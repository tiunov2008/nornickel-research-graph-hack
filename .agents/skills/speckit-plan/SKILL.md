---
name: "speckit-plan"
description: "Execute the implementation planning workflow using the plan template to generate design artifacts."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-plan'"
  loading_instruction: "Claude Code loads this skill when the user asks to generate implementation plans, architecture/design artifacts, or `plan.md`."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/plan.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  Replaces Codex `/speckit-plan`. Reads template + spec via Read, fills
  plan.md via Edit/Write. No PowerShell prerequisite script; no
  extensions.yml hook machinery.

  Claude-specific deltas:
  - Use Grep/Glob when exploring the codebase for architecture context.
  - Use `Plan` agent type (subagent) for heavyweight exploration; reserve
    for design clarity, not for routine generation.
  - Output `plan.md` as a single Write call; if a partial plan emerges
    across turns, Edit-incremental is fine.
-->


## User Input

```text
$ARGUMENTS
```

**Claude Code** — consider user input as the engineering focus.

## Pre-Execution

- Resolve feature directory via `.specify/integration.json` or user mention.
- Read `.specify/templates/plan-template.md`, `FEATURE_DIR/spec.md`, `.specify/memory/constitution.md`.
- Use Glob + Grep to understand the current codebase shape and writing conventions.

## Outline

Generate a `plan.md` for the active feature that conforms to `.specify/templates/plan-template.md`. The plan MUST:

- Reflect the user stories, functional requirements, and success criteria from the active `spec.md`.
- Comply with the project's constitution (data-grounded, public API boundary, stable graph identity, observable local services).
- Map every phase to concrete tasks; respect `[P]` semantics where designed in template.
- Include technical context (stack, dependencies, integration points, performance, security, observability).

Execution:

1. Read templates and spec.
2. Build a project-structure summary (top-level directories, key files, build/dev/test commands via Glob).
3. Decide language/runtime, frameworks, key dependencies, conventions from codebase evidence.
4. Define phases — Setup, Foundational, User Story phases (P1, P2, ...), Polish. Each phase names_file_path and acceptance checks.
5. Follow `Implementation Strategy` section guidance (MVP first, incremental delivery, parallel opportunities).
6. Follow `Testing Strategy` section guidance (TDD discipline, contract tests, integration tests).
7. Follow `Constitution Check` section — prove each principle is satisfied by the plan.
8. Write the complete plan to `FEATURE_DIR/plan.md`.

## Done When

- [ ] plan.md conforms to template (heading hierarchy, sections)
- [ ] Plan references Constitution Check and shows compliance
- [ ] Phases cover every user story
- [ ] TDD strategy explicit per story
- [ ] Plan saved to FEATURE_DIR
