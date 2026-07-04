---
name: "speckit-tasks"
description: "Generate an actionable, dependency-ordered tasks.md for the feature based on available design artifacts."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-tasks'"
  loading_instruction: "Claude Code loads this skill when the user asks to generate `tasks.md` from a spec/plan, or to re-decompose the plan into actionable tasks."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/tasks.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  Replaces Codex `/speckit-tasks`. Generates `tasks.md` via Write from
  the active spec/plan/data-model. No PowerShell prerequisites; no
  Codex extensions.yml hooks.

  Claude-specific deltas:
  - The output tasks.md is the source of truth — Claude Code prefers
    the TaskCreate / TaskUpdate tool to mirror a subset for live
    progress tracking, NOT to replace the file.
  - Each task MUST include exact file paths (the local convention is
    a monorepo with apps/ and packages/, so be explicit).
  - Follow the existing bucket-style tags `[B#]` if the feature
    already uses them (e.g., 002-neo4j-graphql-migration uses B0..B10).
-->


## User Input

```text
$ARGUMENTS
```

**Claude Code** — interpret user arguments as scope hints. If empty, generate a full tasks.md.

## Pre-Execution

- Resolve `FEATURE_DIR` via `.specify/integration.json` or user mention.
- Read `FEATURE_DIR/spec.md`, `FEATURE_DIR/plan.md`, optional `data-model.md` / `contracts/`.
- Use Glob to detect monorepo layout (`apps/`, `packages/`) for accurate file paths.

## Outline

Generate a `tasks.md` for the active feature following `.specify/templates/tasks-template.md`.

Execution:

1. Identify user stories (P1, P2, P3) and their acceptance criteria.
2. Identify cross-cutting foundations (DB, auth, infra, shared types) from plan.md.
3. Break into phases:

   - Phase 1: Setup (project skeleton, lint, ignore files, schema, etc.)
   - Phase 2: Foundational — blocks all user stories
   - Phase 3..N: user story phases (P1 first, then P2, etc.)
   - Phase N+1: Polish

4. For each task:

   - `T###` ID.
   - `[P]` marker if independent (different files, no prerequisite).
   - `[Story]` marker where relevant (`[US1]`, `[US2]`, ...).
   - Verb-first description with concrete file path (and bucket tag `[B#]` if the feature uses them).

5. Respect dependency ordering. Each `[P]` task must be ready when its phase begins.

6. Add `Dependencies & Execution Order` section explaining phases and `[P]` semantics.
7. Add `Implementation Strategy` covering MVP-first and incremental delivery.

Quality bar:

- Right-sized: each task ≤ 1 sitting; clearly achievable by one agent.
- Test-first where the feature has explicit tests.
- Every FR/SC has at least one task.

8. Write the file. Report task count.

## Done When

- [ ] tasks.md saved at FEATURE_DIR with all phases
- [ ] Every FR/SC has at least one task
- [ ] Dependency/strategy sections present
- [ ] File matches template structure
