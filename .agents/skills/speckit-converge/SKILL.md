---
name: "speckit-converge"
description: "Assess the current codebase against the feature's spec, plan, and tasks, then append any remaining unbuilt work as new tasks to tasks.md so implement can complete it."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-converge'"
  loading_instruction: "Claude Code loads this skill when the user asks to reconcile implementation drift, post-implementation audit, or resync spec/plan/code."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/converge.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  Replaces Codex `/speckit-converge`. Reads spec/plan/tasks via Read,
  compares against current source via Grep/Glob, and surfaces drift.
  Edits to tasks.md are NOT applied without explicit user approval.

  Claude-specific deltas:
  - PowerShell prerequisite scripts replaced by Read tools.
  - Use Grep/Glob for source discovery rather than bash agents.
  - The appended tasks should be added with the same `[B#]` bucket
    labelling style used elsewhere in this repository's tasks.md.
-->

## User Input

```text
$ARGUMENTS
```

**Claude Code** — consider the user arguments as the focus area (which story / bucket to converge on). Default to all phases if empty.

## Pre-Execution

- Resolve active feature directory from `.specify/integration.json` or from the user's first mention.
- Read `FEATURE_DIR/spec.md`, `FEATURE_DIR/plan.md`, `FEATURE_DIR/tasks.md`.
- Read `.specify/memory/constitution.md`.

## Outline

Assess the live codebase against the active feature's spec/plan/tasks and append any missing work back into `tasks.md` so `speckit-implement` finishes the job.

Execution:

1. **Drive-task scan**: load each task in `tasks.md`; mark `[DONE]` based on actual code presence (Grep/Glob + Read of cited paths).
2. **Spec coverage scan**: for each Functional Requirement (`FR-###`) and Success Criterion (`SC-###`), confirm there is at least one `[DONE]` task that addresses it.
3. **Plan component check**: confirm all artifacts named in `plan.md` (data flows, contracts, env vars, scripts) exist physically.
4. **Gap finding**: for tasks marked `[DONE]` but missing from code, demote to `[INCOMPLETE]` with a note. For FRs/SCs that lack a `[DONE]` task, generate one or more new tasks following the prefixed `T###` convention, with `[B#]` bucket tag where applicable.
5. **Append edited tasks.md**: only after user explicitly approves. Never overwrite existing entries; append new ones under the appropriate "Deferred" or "Remaining Work" headers.
6. **Summary**: report convergence score (completed / total), list newly added tasks, and recommend the next step (`speckit-implement`, `speckit-analyze`, or stop).

## Done When

- [ ] Drift score computed
- [ ] All FRs and SCs mapped to at least one task
- [ ] User approved appended tasks (or queued)
- [ ] Convergence summary reported
