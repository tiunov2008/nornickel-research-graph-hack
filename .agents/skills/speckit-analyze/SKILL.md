---
name: "speckit-analyze"
description: "Perform a non-destructive cross-artifact consistency and quality analysis across spec.md, plan.md, and tasks.md after task generation."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-analyze'"
  loading_instruction: "Claude Code loads this skill when the user asks to analyze Spec Kit artifacts, run consistency checks, or audit spec/plan/tasks coverage."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/analyze.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  This skill is intended for the Claude Code agent. It replaces Codex's
  slash-command `/speckit-analyze` flow. The contents that formerly referenced
  Codex runtime hooks (check-prerequisites.ps1, extensions.yml, EXECUTE_COMMAND)
  are preserved as informational references — they are NOT executed by
  Claude Code. Use Read/Glob/Grep directly on spec/plan/tasks files instead.

  Claude Code-specific deltas:
  - Skip PowerShell prerequisite checks; use Read directly on FEATURE_DIR/spec.md, plan.md, tasks.md.
  - Skip extensions.yml after-hook checks. Hooks live in .claude/settings.json and are managed by the harness, not by this skill.
  - Replace "Run /speckit-X" with "Read on the relevant artifact and run an analysis pass".
  - Replace mandatory after-hooks "EXECUTE_COMMAND:" emission with a textual recommendation for the user.
-->


## User Input

```text
$ARGUMENTS
```

**Claude Code** — consider the user-provided arguments (if not empty); otherwise the analysis runs against the active feature directory derived from `.specify/integration.json` (`feature_directory`).

## Pre-Execution

Claude Code does not enforce pre-execution hooks as a script. Instead:

- Confirm a feature directory exists (`specs/NNN-feature/`). If absent, ask the user which feature to analyze.
- Confirm the three artifacts exist: `spec.md`, `plan.md`, `tasks.md`. If any is missing, name the gap and ask the user whether to skip that artifact in this pass.
- The constitution lives at `.specify/memory/constitution.md` — load it before analysis; missing principles mean a degraded review.

This skill does not write artifacts. If the user wants follow-up edits, recommend `speckit-implement` or a manual Edit pass.

## Goal

Identify inconsistencies, duplications, ambiguities, and underspecified items across the three core artifacts (`spec.md`, `plan.md`, `tasks.md`) before implementation. Run only after `tasks.md` is complete.

## Operating Constraints

**STRICTLY READ-ONLY**: Do **not** modify any files. Output a structured analysis report. Offer an optional remediation plan; the user must explicitly approve any follow-up editing commands.

**Constitution Authority**: `.specify/memory/constitution.md` is non-negotiable within this analysis scope. Constitution conflicts are CRITICAL findings; advise the user to amend the spec/plan/tasks — never the constitution silently.

## Execution Steps

### 1. Initialize Analysis Context

Use Read on the active feature directory (parse from `.specify/integration.json` if present, else take the directory the user opened). Derive paths:

- SPEC = FEATURE_DIR/spec.md
- PLAN = FEATURE_DIR/plan.md
- TASKS = FEATURE_DIR/tasks.md

Abort with a clear error message if any required file is missing and tell the user to run the missing prerequisite command (`speckit-specify`, `speckit-plan`, `speckit-tasks`).

### 2. Load Artifacts (Progressive Disclosure)

Read only the minimal context from each artifact:

**From spec.md:**
- Overview/Context
- Functional Requirements
- Success Criteria (measurable outcomes)
- User Stories
- Edge Cases (if present)

**From plan.md:**
- Architecture/stack choices
- Data Model references
- Phases
- Technical constraints

**From tasks.md:**
- Task IDs, descriptions, phases, `[P]` markers, referenced file paths

**From constitution:**
- `.specify/memory/constitution.md` — Principle names and MUST/SHOULD statements

### 3. Build Semantic Models

Internal representations (do not include raw artifacts in output):

- **Requirements inventory**: For each FR-### and SC-###, record a stable key.
- **User story/action inventory**: Discrete user actions with acceptance criteria.
- **Task coverage mapping**: Map each task to one or more requirements or stories.
- **Constitution rule set**: Principle names and normative statements.

### 4. Detection Passes (Token-Efficient Analysis)

Focus on high-signal findings. Limit to 50 findings; aggregate remainder in overflow.

- **Duplication**: near-duplicate FRs, redundant wording.
- **Ambiguity**: vague adjectives without measurable criteria; unresolved placeholders (`TODO`, `TKTK`, `???`, `<placeholder>`).
- **Underspecification**: verbs without object/measurable outcome; missing acceptance criteria alignment; tasks referencing undefined files/components.
- **Constitution Alignment**: any MUST violation; missing mandated sections/gates.
- **Coverage Gaps**: requirements with zero tasks; tasks with no mapped requirement/story; SCs requiring buildable work not reflected in tasks.
- **Inconsistency**: terminology drift; entities referenced in plan but absent in spec; conflicting task ordering; conflicting stack requirements.

### 5. Severity Assignment

- **CRITICAL**: Constitution MUST violation, missing core artifact, requirement with zero coverage blocking baseline.
- **HIGH**: Duplicate/conflicting requirement, untestable acceptance criterion, ambiguous security/performance attribute.
- **MEDIUM**: Terminology drift, missing non-functional coverage, underspecified edge case.
- **LOW**: Wording/style improvements.

### 6. Produce Compact Analysis Report

Markdown report (no file writes):

## Specification Analysis Report

| ID  | Category | Severity | Location(s) | Summary | Recommendation |
|-----|----------|----------|-------------|---------|----------------|

**Coverage Summary Table:**

| Requirement Key | Has Task? | Task IDs | Notes |
|-----------------|-----------|----------|-------|

**Constitution Alignment Issues:** *(if any)*

**Unmapped Tasks:** *(if any)*

**Metrics:**

- Total Requirements
- Total Tasks
- Coverage % (requirements with ≥1 task)
- Ambiguity Count
- Duplication Count
- Critical Issues Count

### 7. Provide Next Actions

- If CRITICAL issues exist: recommend resolving before `speckit-implement`.
- If only LOW/MEDIUM: user may proceed; provide improvement suggestions.
- Suggest specific commands (`speckit-specify`, `speckit-plan`, manual tasks.md edit).

### 8. Offer Remediation

Ask the user: "Would you like me to suggest concrete remediation edits for the top N issues?" (Do NOT apply them automatically.)

## Operating Principles

- Keep tokens efficient — load incrementally.
- NEVER modify files.
- NEVER hallucinate missing sections.
- Prioritize constitution violations (always CRITICAL).
- Cite specific instances over generic patterns.
- Report zero issues gracefully (success report with coverage stats).

## Context

$ARGUMENTS
