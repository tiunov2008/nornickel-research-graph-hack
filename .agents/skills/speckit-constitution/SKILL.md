---
name: "speckit-constitution"
description: "Create or update the project constitution from interactive or provided principle inputs, ensuring all dependent templates stay in sync."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-constitution'"
  loading_instruction: "Claude Code loads this skill when the user asks to amend, create, or refresh the project constitution."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/constitution.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  Replaces Codex `/speckit-constitution`. Operates on
  `.specify/memory/constitution.md` directly via Edit/Write.

  Differences from Codex:
  - No PowerShell `check-prerequisites.ps1` calls; use Read/Glob directly.
  - Codex's `.specify/extensions.yml` hook machinery is replaced by Claude
    Code hooks in `.claude/settings.json`. If a "Mandatory Pre-Hook" is
    registered there, surface it but do not execute it from this skill.
  - Placeholders in the constitution template are still bracketed tokens
    such as `[PROJECT_NAME]`, `[PRINCIPLE_1_NAME]`. Fill them precisely.
  - Version bump follows the same SemVer rules. Update version + dates.
  - Emit a Sync Impact Report as an HTML comment at the top of the file.
-->


## User Input

```text
$ARGUMENTS
```

**Claude Code** — consider the user-provided arguments as the principle set to encode; if empty, derive values from the existing constitution context.

## Pre-Execution

1. Read `.specify/templates/constitution-template.md` to know the placeholder shape.
2. Read `.specify/memory/constitution.md` — that is the file to update.
3. If `constitution.md` is missing, copy the template first.
4. Check `.claude/settings.json` for `hooks.SessionStart` and `hooks.PreToolUse` entries that may need to be re-told about the constitution update. If the user opted into hooks, surface them in the final report; do **not** invoke them yourself.

## Outline

You are updating the project constitution at `.specify/memory/constitution.md`. The file is a TEMPLATE containing placeholder tokens in square brackets (e.g. `[PROJECT_NAME]`, `[PRINCIPLE_1_NAME]`). Your job is to (a) collect/derive concrete values, (b) fill the template precisely, (c) propagate any amendments across dependent artifacts.

Follow this execution flow:

1. Load the existing constitution. Identify every placeholder token of the form `[ALL_CAPS_IDENTIFIER]`. **IMPORTANT**: The user may require fewer or more principles than the template. Respect the count if specified; otherwise follow the general template shape.

2. Collect/derive values:

   - User input (this conversation) → use directly.
   - Otherwise, infer from repo context (README, AGENTS.md, prior constitution versions).
   - `RATIFICATION_DATE`: original adoption date (mark `TODO(<FIELD>)` if unknown).
   - `LAST_AMENDED_DATE`: today if changes are made, otherwise keep previous.
   - `CONSTITUTION_VERSION`: SemVer bump — MAJOR for breaking principle changes, MINOR for new sections, PATCH for clarifications. When ambiguous, surface reasoning before finalizing.

3. Draft the updated constitution:

   - Replace every placeholder with concrete text. No bracketed tokens left except intentionally retained slots with explicit justification.
   - Preserve heading hierarchy; remove comments that no longer add clarifying guidance.
   - Each Principle section: name, paragraph (or bullets) capturing non-negotiable rules, explicit rationale if not obvious.
   - Governance section: amendment procedure, versioning policy, compliance review expectations.

4. Consistency propagation (convert prior checklist into active checks):

   - Read `.specify/templates/plan-template.md` — update any Constitution Check/refs to match new principles.
   - Read `.specify/templates/spec-template.md` — update if new mandatory sections/constraints were added.
   - Read `.specify/templates/tasks-template.md` — update categorization to reflect new principle-driven task types.
   - Read each command file in `.agents/skills/*/SKILL.md` — verify no outdated references (e.g., Codex-only names) remain; replace with Claude Code guidance where generic guidance is required.
   - Read runtime guidance docs (`README.md`, `AGENTS.md`, `CLAUDE.md`) — update references to changed principles.

5. Produce a Sync Impact Report (prepend as an HTML comment at the top of the constitution file):

   - Version change: old → new
   - Modified principles (old title → new title if renamed)
   - Added sections / Removed sections
   - Templates requiring updates (✅ updated / ⚠ pending) with paths
   - Follow-up TODOs if any placeholders intentionally deferred

6. Validation before final output:

   - No remaining unexplained bracket tokens.
   - Version line matches report.
   - Dates ISO format YYYY-MM-DD.
   - Principles are declarative, testable, free of vague language.

7. Write the completed constitution back to `.specify/memory/constitution.md` (overwrite).

8. Output a final summary:

   - New version + bump rationale.
   - Files flagged for manual follow-up.
   - Suggested commit message, e.g.,
     `docs: amend constitution to vX.Y.Z (principle additions + governance update)`.

Formatting & Style:

- Markdown headings must match the template (no demote/promote).
- Long rationale lines wrap <100 chars but do not break awkwardly.
- One blank line between sections.
- No trailing whitespace.

If critical info missing, insert `TODO(<FIELD_NAME>)` and include the deferred item in the Sync Impact Report.

Never create a new template — operate on the existing `.specify/memory/constitution.md`.

## Post-Execution

Claude Code does not run Codex-style mandatory hooks. Instead:

- Read `.claude/settings.json` and surface any `Stop` hook that the user may want triggered so the user can decide whether to invoke it.
- If no hooks are registered, skip silently.
