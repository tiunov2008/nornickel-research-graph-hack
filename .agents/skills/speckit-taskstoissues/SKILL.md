---
name: "speckit-taskstoissues"
description: "Convert existing tasks into actionable, dependency-ordered GitHub issues for the feature based on available design artifacts."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-taskstoissues'"
  loading_instruction: "Claude Code loads this skill when the user wants to push tasks.md into GitHub Issues via the `gh` CLI."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/taskstoissues.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  Replaces Codex `/speckit-taskstoissues`. Reads tasks.md and creates
  GitHub issues via `gh issue create` (Bash).

  Claude-specific deltas:
  - Use Bash to invoke `gh` (which Claude Code has access via the
    filesystem); no Codex CLI hooks.
  - Prefer sequential Label/Body construction per task to keep the
    command surface auditable.
  - Mirror the existing `[B#]` bucket tag into a `bucket:<name>` label
    wherever the feature uses buckets (see 002-neo4j-graphql-migration).
-->


## User Input

```text
$ARGUMENTS
```

**Claude Code** — interpret user arguments as additional labels or scope filters. If empty, process all open tasks (those marked `- [ ]` in tasks.md).

## Pre-Execution

- Resolve `FEATURE_DIR`.
- Read `FEATURE_DIR/tasks.md`, `.specify/memory/constitution.md`.
- Verify `gh` CLI is available (`gh --version`). If it fails, abort with an explanation that the user must install or authenticate `gh`.

## Outline

Convert open tasks in `tasks.md` (`- [ ]`) into GitHub Issues using `gh`.

Execution:

1. Pre-flight: `gh auth status` should report logged-in.
2. Identify labels already on the repo (`gh label list`); create missing ones (`gh label create`) for:
   - `phase:setup`, `phase:foundational`, `phase:US1`, ... as applicable.
   - Bucket labels (`bucket:B0`, `bucket:B1`, ...) when the feature uses buckets.
   - `parallel:P` if the task is parallelizable.
   - `priority:P1`, `priority:P2`, `priority:P3` if user stories have priority.
3. For each `- [ ]` task:

   - Title: `T### [Phase?] <short description>`.
   - Body: full FR/SC anchor + bucket tag + dependencies + file paths + acceptance.
   - Labels: phase + bucket + priority + parallel.
   - Output the issue URL.

4. Track which task IDs were issued, which were skipped (already addressed, marked `[X]`).

Quality bar:

- Do not duplicate issues for tasks already created in a previous run.
- Surface conflicts (issue title collision) and stop; let the user resolve.

5. Print a summary (count of issues opened, list of issue URLs, list of skipped tasks with rationale).

## Done When

- [ ] Each open task has at most one matching GitHub issue
- [ ] Labels consistent across issues
- [ ] Summary printed with issue URLs
