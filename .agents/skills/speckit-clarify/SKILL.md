---
name: "speckit-clarify"
description: "Identify underspecified areas in the current feature spec by asking up to 5 highly targeted clarification questions and encoding answers back into the spec."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-clarify'"
  loading_instruction: "Claude Code loads this skill when the user asks to clarify, gap-fill, or reduce ambiguity in a Spec Kit spec."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/clarify.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  Replaces Codex's `/speckit-clarify`. Use this skill when the user wants to
  detect underspecification in the active feature spec.

  Differences from Codex:
  - The PowerShell prerequisite script is replaced with a direct Glob/Read for
    `specs/<dir>/spec.md`.
  - Codex "Mandatory Post-Execution Hooks" with EXECUTE_COMMAND: are replaced
    with a textual completion report and AskUserQuestion-based clarifications.
  - Use AskUserQuestion when asking the ≤5 questions; this skill integrates
    the answer back into the spec file via Edit/Write.
-->


## User Input

```text
$ARGUMENTS
```

## Pre-Execution

- Locate the active feature directory: read `.specify/integration.json` for the `feature_directory` field, or use the most recent spec the user mentioned.
- Read `FEATURE_DIR/spec.md`. If `FEATURE_DIR/checklists/requirements.md` exists, read it too.

## Outline

Goal: Detect and reduce ambiguity or missing decision points in the active feature specification and record the clarifications directly in the spec file.

Note: This clarification workflow is intended to run **before** `speckit-plan` so the plan is not built on unknowns. Skipping it increases downstream rework risk.

Execution steps:

1. Resolve the active `FEATURE_DIR` and read `FEATURE_DIR/spec.md` (no PowerShell prerequisites).

2. If it exists, load `.specify/memory/constitution.md` for project principles and governance constraints.

3. Load the current spec file. Run a structured ambiguity & coverage scan using this taxonomy. Mark each category as Clear / Partial / Missing. Produce a coverage map internally.

   Categories:
   - Functional Scope & Behavior (goals, out-of-scope, personas, success criteria)
   - Domain & Data Model (entities, attributes, relationships, identity, lifecycle, scale)
   - Interaction & UX Flow (journeys, error/empty/loading states, accessibility/i18n)
   - Non-Functional Quality Attributes (performance, scalability, reliability, observability, security, compliance)
   - Integration & External Dependencies (services, failure modes, import/export formats, protocols)
   - Edge Cases & Failure Handling (negative scenarios, rate limits, conflict resolution)
   - Constraints & Tradeoffs (language, storage, hosting, rejected alternatives)
   - Terminology & Consistency (canonical glossary, deprecated synonyms)
   - Completion Signals (acceptance criteria testability, done style metrics)
   - Misc / Placeholders (TODO, vague adjectives)

   For each Partial or Missing category, add a candidate question opportunity unless clarification would not materially change implementation or validation strategy.

4. Generate a prioritized queue (≤5 questions). Constraints:

   - Maximum 5 total questions.
   - Each question answerable with EITHER a 2–5 multiple-choice selection OR a short-phrase answer (≤5 words).
   - Only include questions whose answers materially impact architecture, data modeling, task decomposition, test design, UX behavior, operational readiness, or compliance validation.
   - Prefer (Impact × Uncertainty) ordering.
   - Exclude already-answered or trivial stylistic questions.

5. Sequential questioning loop (interactive via AskUserQuestion):

   - ONE question at a time.
   - For multiple-choice: present a recommended option first with reasoning, then a table of alternatives, then offer a short free-text fallback.
   - For short-answer: present a suggested answer based on best practices.
   - Stop when: critical ambiguities resolved, user signals completion, or 5 questions reached.

6. Integration after EACH accepted answer:

   - Ensure a `## Clarifications` section exists; if missing, create it just after the highest-level contextual/overview section.
   - Under it, create `### Session YYYY-MM-DD` (today's date) for the first answer.
   - Append: `- Q: <question> → A: <final answer>`.
   - Immediately apply the clarification to the most appropriate section:
     - Functional ambiguity → Update/add a bullet in Functional Requirements.
     - User interaction / actor distinction → Update User Stories or Actors subsection.
     - Data shape / entities → Update Data Model (preserving order).
     - Non-functional constraint → Add/modify measurable criterion in Success Criteria.
     - Edge case / negative flow → Add bullet under Edge Cases.
     - Terminology conflict → Normalize term across spec; retain original as `(formerly "X")` once.
   - If a clarification invalidates an earlier ambiguous statement, replace it in place.
   - Save the spec file after EACH integration.

7. Validation (after EACH write plus final pass):

   - One bullet per accepted answer (no duplicates).
   - Total asked (accepted) questions ≤ 5.
   - Updated sections contain no lingering vague placeholders the answer was meant to resolve.
   - No contradictory earlier statements remain.
   - Markdown structure valid; only allowed new headings: `## Clarifications`, `### Session YYYY-MM-DD`.
   - Terminology consistent across updated sections.

8. Write the updated spec back to `FEATURE_SPEC`.

9. Re-validate Spec Quality Checklist (only if `FEATURE_DIR/checklists/requirements.md` exists):

   - Snapshot before-state of each GitHub-style checkbox `- [ ]`, `- [x]`, `- [X]`.
   - Re-evaluate each item against the updated spec.
   - Toggle `[ ] ↔ [x]` only when state actually changes.
   - Save the checklist file; preserve every other byte (whitespace, headings, ordering) to keep diffs minimal.
   - Report `before/after` counts and list newly-passing items and regressions.

Behavior rules:

- Skip formal clarification if no meaningful ambiguities remain; report "No critical ambiguities detected."
- Never exceed 5 questions (retries don't count as new questions).
- Avoid speculative tech-stack questions unless the absence blocks functional clarity.
- Respect user early termination ("stop", "done", "proceed").

## Done When

- [ ] Spec ambiguities identified and clarifications integrated into spec file
- [ ] Spec quality checklist re-validated (if present)
- [ ] Completion reported to user with questions answered, sections touched, and checklist status
