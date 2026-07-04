---
name: "speckit-specify"
description: "Create or update the feature specification from a natural language feature description."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-specify'"
  loading_instruction: "Claude Code loads this skill when the user describes a new feature and asks to draft a Spec Kit spec from it."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/specify.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  Replaces Codex `/speckit-specify`. Generates `spec.md` via Write from
  a natural-language description. No PowerShell prerequisites; no
  Codex extensions.yml hooks.

  Claude-specific deltas:
  - Use AskUserQuestion (max 5) to disambiguate underspecification
    before drafting user stories. (For deep clarity, hand off to
    `speckit-clarify` after this skill.)
  - The template at `.specify/templates/spec-template.md` defines the
    shape; preserve its required sections: User Scenarios & Testing,
    Requirements, Success Criteria, Assumptions.
  - Feature branch name `NNN-<kebab-case-slug>` follows the existing
    `001-`, `002-` numbering in this repo.
-->


## User Input

```text
$ARGUMENTS
```

**Claude Code** — treat `$ARGUMENTS` as user's natural-language feature description. If empty, AskUserQuestion to obtain it.

## Pre-Execution

- Read `.specify/templates/spec-template.md` and `.specify/memory/constitution.md`.
- Use `ls specs/` (Bash) to find the next available feature number; or read `.specify/integration.json`.

## Outline

Create a new feature specification at `specs/NNN-<slug>/spec.md` from the user's natural-language description. Follow the spec template structure; preserve required sections.

Execution:

1. Derive a slug (kebab-case, max 4 words).
2. Derive next `NNN` from existing specs directory.
3. Draft user stories prioritized (P1, P2, P3). Each story:

   - Independent test description.
   - 2–4 acceptance scenarios using `Given / When / Then`.
   - Why this priority.

4. Derive Functional Requirements (`FR-###`) numbered sequentially, using MUST/SHOULD language from constitution.
5. List Key Entities (only if feature involves data).
6. Draft measurable Success Criteria (`SC-###`) — each testable, no vague adjectives.
7. State Assumptions explicitly.

Quality bar:

- One slice of value per story (independently deployable).
- No ["NEEDS CLARIFICATION"] left behind in committed specs — either resolve via AskUserQuestion or defer to `speckit-clarify`.
- Markdown headings preserved from template; do not demote/promote.

8. Write the file. Print the path.

If user input is too sparse, AskUserQuestion with no more than 5 questions before proceeding.

## Done When

- [ ] spec.md saved at FEATURE_DIR with all required template sections
- [ ] Feature number, slug, branch name reported
- [ ] Source description preserved in `**Input**` field of spec.md
