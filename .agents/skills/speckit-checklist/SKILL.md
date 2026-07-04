---
name: "speckit-checklist"
description: "Generate a custom checklist for the current feature based on user requirements."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-checklist'"
  loading_instruction: "Claude Code loads this skill when the user wants a domain-specific checklist (e.g., requirements, UX, security, testing) for an active feature."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/checklist.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  Replaces Codex `/speckit-checklist`. Generates checklist files in
  `FEATURE_DIR/checklists/<name>.md` using Write. Checklist content is
  derived from spec.md + user arguments; no PowerShell prerequisite
  scripts; no Codex extensions.yml hooks.

  Claude-specific deltas:
  - When asking the user for the checklist focus, prefer AskUserQuestion
    with 2–5 well-scoped options (requirements quality, UX, accessibility,
    security, performance, testing discipline, API contract design, etc.).
  - The checklist should remain scoped; if the user's request is vague,
    ask. Do not invent categories.
-->


## User Input

```text
$ARGUMENTS
```

**Claude Code** — interpret user arguments as the checklist focus (e.g., "requirements", "ux", "security", "testing"). If empty, AskUserQuestion to choose a focus area.

## Pre-Execution

- Resolve active feature directory (from `.specify/integration.json` or user mention).
- Read `.specify/templates/checklist-template.md`, `FEATURE_DIR/spec.md`.
- Read existing checklists in `FEATURE_DIR/checklists/` to avoid duplicates (Glob).

## Outline

Generate a checklist at `FEATURE_DIR/checklists/<focus>.md` filled with `[ ]` items that validate quality of the spec/plan/tasks in the chosen focus area.

Execution:

1. Pick focus area; AskUserQuestion if not provided.
2. Read the template; preserve heading structure.
3. Draft checklist items. Each item must be:

   - Independently verifiable.
   - Testable (objective pass/fail signal).
   - Free of vague adjectives ("robust", "intuitive", "fast") unless followed by a measurable criterion.
   - Tied to the spec (cite FR-### or SC-### if applicable).

4. Write the file. Do not overwrite existing checklists — append `-v2` to the filename only if a conflict.
5. Print a count of items generated and the file path.

## Done When

- [ ] Checklist file created at FEATURE_DIR/checklists/<focus>.md
- [ ] Each item is verifiable and tied to a spec reference where applicable
- [ ] Path and item count reported
