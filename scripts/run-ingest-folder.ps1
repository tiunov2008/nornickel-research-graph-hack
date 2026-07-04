param(
  [string]$SourceDir,
  [string]$Endpoint = "http://127.0.0.1:8000/ingest/document",
  [ValidateSet("auto", "full", "dry_run")]
  [string]$Mode = "full",
  [int]$BatchSize = 10,
  [int]$TimeoutSeconds = 7200,
  [string]$RunRoot = "artifacts/ingest-runs",
  [string]$RunId = "",
  [string]$Neo4jContainer = "nornickel-research-graph-neo4j",
  [string]$Neo4jImage = "neo4j:5.26.28-community",
  [switch]$NoSnapshots,
  [switch]$NoFinalSnapshot
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Net.Http

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $repoRoot

if (-not $SourceDir) {
  throw "SourceDir is required."
}

$sourcePath = Resolve-Path -LiteralPath $SourceDir

if (-not $RunId) {
  $RunId = Get-Date -Format "yyyyMMdd-HHmmss"
}

$runDir = Join-Path $repoRoot (Join-Path $RunRoot $RunId)
$responsesDir = Join-Path $runDir "responses"
$snapshotsDir = Join-Path $runDir "snapshots"
$logPath = Join-Path $runDir "runner.log"
$resultsPath = Join-Path $runDir "results.jsonl"
$manifestPath = Join-Path $runDir "manifest.json"

New-Item -ItemType Directory -Force -Path $runDir, $responsesDir, $snapshotsDir | Out-Null

function Write-Log {
  param([string]$Message)
  $line = "{0} {1}" -f (Get-Date -Format "yyyy-MM-ddTHH:mm:ssK"), $Message
  $line | Tee-Object -FilePath $logPath -Append
}

function ConvertTo-JsonLine {
  param([hashtable]$Value)
  return ($Value | ConvertTo-Json -Compress -Depth 20)
}

function Wait-HttpOk {
  param(
    [string]$Url,
    [string]$Method = "GET",
    [string]$Body = "",
    [int]$TimeoutSeconds = 180
  )

  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  while ((Get-Date) -lt $deadline) {
    try {
      if ($Method -eq "POST") {
        $response = Invoke-WebRequest -UseBasicParsing -Uri $Url -Method POST -ContentType "application/json" -Body $Body -TimeoutSec 10
      } else {
        $response = Invoke-WebRequest -UseBasicParsing -Uri $Url -Method GET -TimeoutSec 10
      }
      if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 300) {
        return
      }
    } catch {
      Start-Sleep -Seconds 3
    }
  }

  throw "Timed out waiting for $Url"
}

function Wait-Services {
  Write-Log "Waiting for web GraphQL and ingest_agent health"
  Wait-HttpOk -Url "http://127.0.0.1:3067/api/graphql" -Method POST -Body '{"query":"{ __typename }"}' -TimeoutSeconds 300
  Wait-HttpOk -Url "http://127.0.0.1:8000/health" -TimeoutSeconds 300
}

function Invoke-Docker {
  param([string[]]$DockerArgs)
  Write-Log ("docker " + ($DockerArgs -join " "))
  & docker @DockerArgs
  if ($LASTEXITCODE -ne 0) {
    throw "docker command failed with exit code $LASTEXITCODE"
  }
}

function New-Neo4jSnapshot {
  param([int]$AfterCount)

  $label = "after-{0:D6}" -f $AfterCount
  $snapshotDir = Join-Path $snapshotsDir $label
  New-Item -ItemType Directory -Force -Path $snapshotDir | Out-Null

  $mount = "{0}:/backups" -f (Resolve-Path $snapshotDir)
  $dumpPath = Join-Path $snapshotDir "neo4j.dump"
  $namedDumpPath = Join-Path $snapshotDir ("neo4j-{0}.dump" -f $label)
  $metaPath = Join-Path $snapshotDir "snapshot.json"

  Write-Log "Snapshot ${label}: stopping compose services"
  try {
    Invoke-Docker -Args @("compose", "stop", "assistant_agent", "ingest_agent", "web", "neo4j")

    Write-Log "Snapshot ${label}: dumping Neo4j database"
    Invoke-Docker -Args @(
      "run",
      "--rm",
      "--volumes-from", $Neo4jContainer,
      "-v", $mount,
      $Neo4jImage,
      "/var/lib/neo4j/bin/neo4j-admin",
      "database",
      "dump",
      "neo4j",
      "--to-path=/backups",
      "--overwrite-destination=true"
    )

    if (Test-Path -LiteralPath $namedDumpPath) {
      Remove-Item -LiteralPath $namedDumpPath -Force
    }
    Move-Item -LiteralPath $dumpPath -Destination $namedDumpPath -Force

    @{
      afterCount = $AfterCount
      createdAt = (Get-Date).ToString("o")
      dump = $namedDumpPath
      neo4jContainer = $Neo4jContainer
      neo4jImage = $Neo4jImage
    } | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $metaPath -Encoding UTF8

    Write-Log "Snapshot ${label}: saved $namedDumpPath"
  } finally {
    Write-Log "Snapshot ${label}: starting compose services"
    & docker compose up -d neo4j web ingest_agent assistant_agent | Tee-Object -FilePath $logPath -Append
    if ($LASTEXITCODE -ne 0) {
      throw "docker compose up failed after snapshot $label"
    }
    Wait-Services
  }
}

function Invoke-IngestFile {
  param(
    [string]$Path,
    [string]$ResponsePath
  )

  $client = [System.Net.Http.HttpClient]::new()
  $client.Timeout = [TimeSpan]::FromSeconds($TimeoutSeconds)

  $content = [System.Net.Http.MultipartFormDataContent]::new()
  $stream = $null

  try {
    $content.Add([System.Net.Http.StringContent]::new($Mode), "mode")

    $stream = [System.IO.File]::OpenRead($Path)
    $fileContent = [System.Net.Http.StreamContent]::new($stream)
    $fileContent.Headers.ContentType = [System.Net.Http.Headers.MediaTypeHeaderValue]::Parse("application/octet-stream")
    $content.Add($fileContent, "file", [System.IO.Path]::GetFileName($Path))

    $started = Get-Date
    $response = $client.PostAsync($Endpoint, $content).GetAwaiter().GetResult()
    $body = $response.Content.ReadAsStringAsync().GetAwaiter().GetResult()
    $elapsedMs = [int]((Get-Date) - $started).TotalMilliseconds

    Set-Content -LiteralPath $ResponsePath -Value $body -Encoding UTF8

    return @{
      ok = $response.IsSuccessStatusCode
      statusCode = [int]$response.StatusCode
      elapsedMs = $elapsedMs
      responsePath = $ResponsePath
      error = $null
    }
  } catch {
    $elapsedMs = if ($started) { [int]((Get-Date) - $started).TotalMilliseconds } else { 0 }
    $errorText = $_.Exception.ToString()
    Set-Content -LiteralPath $ResponsePath -Value $errorText -Encoding UTF8
    return @{
      ok = $false
      statusCode = 0
      elapsedMs = $elapsedMs
      responsePath = $ResponsePath
      error = $_.Exception.Message
    }
  } finally {
    if ($stream) {
      $stream.Dispose()
    }
    $content.Dispose()
    $client.Dispose()
  }
}

$files = Get-ChildItem -LiteralPath $sourcePath -Recurse -File |
  Where-Object { $_.Extension.ToLowerInvariant() -in @(".pdf", ".docx") } |
  Sort-Object FullName

$manifest = @{
  runId = $RunId
  sourceDir = $sourcePath.Path
  endpoint = $Endpoint
  mode = $Mode
  batchSize = $BatchSize
  createdAt = (Get-Date).ToString("o")
  fileCount = $files.Count
  totalBytes = ($files | Measure-Object Length -Sum).Sum
  files = @(
    for ($i = 0; $i -lt $files.Count; $i++) {
      @{
        index = $i + 1
        path = $files[$i].FullName
        length = $files[$i].Length
      }
    }
  )
}

$manifest | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $manifestPath -Encoding UTF8

$done = @{}
if (Test-Path -LiteralPath $resultsPath) {
  Get-Content -LiteralPath $resultsPath | Where-Object { $_.Trim() } | ForEach-Object {
    $record = $_ | ConvertFrom-Json
    $done[[int]$record.index] = $true
  }
}

$completedCount = $done.Count
Write-Log "Starting ingest run ${RunId}: files=$($files.Count), alreadyDone=$completedCount, mode=$Mode"
Wait-Services

for ($i = 0; $i -lt $files.Count; $i++) {
  $index = $i + 1
  if ($done.ContainsKey($index)) {
    continue
  }

  $file = $files[$i]
  $responsePath = Join-Path $responsesDir ("{0:D6}.json" -f $index)
  Write-Log ("Ingest {0:D6}/{1:D6}: {2}" -f $index, $files.Count, $file.FullName)

  $result = Invoke-IngestFile -Path $file.FullName -ResponsePath $responsePath
  $completedCount += 1

  $record = @{
    index = $index
    completedCount = $completedCount
    path = $file.FullName
    length = $file.Length
    extension = $file.Extension.ToLowerInvariant()
    mode = $Mode
    ok = $result.ok
    statusCode = $result.statusCode
    elapsedMs = $result.elapsedMs
    responsePath = $result.responsePath
    error = $result.error
    completedAt = (Get-Date).ToString("o")
  }
  ConvertTo-JsonLine -Value $record | Add-Content -LiteralPath $resultsPath -Encoding UTF8

  Write-Log ("Done {0:D6}: ok={1}, status={2}, elapsedMs={3}" -f $index, $result.ok, $result.statusCode, $result.elapsedMs)

  if (-not $NoSnapshots -and $BatchSize -gt 0 -and ($completedCount % $BatchSize) -eq 0) {
    New-Neo4jSnapshot -AfterCount $completedCount
  }
}

if (-not $NoSnapshots -and -not $NoFinalSnapshot -and $completedCount -gt 0 -and ($completedCount % $BatchSize) -ne 0) {
  New-Neo4jSnapshot -AfterCount $completedCount
}

Write-Log "Ingest run ${RunId} complete: completedCount=$completedCount"
