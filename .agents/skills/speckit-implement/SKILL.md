---
name: "speckit-implement"
description: "Execute the implementation plan by processing and executing all tasks defined in tasks.md using Claude Code's tools."
metadata:
  ai_provider: "claude-code"
  skill_invocation: "Skill tool by skill name 'speckit-implement'"
  loading_instruction: "Claude Code loads this skill when the user asks to implement a feature, run the migration plan, or execute the tasks artifact end-to-end."
  project: "nornickel-research-graph"
  framework: "spec-kit@0.12.5.dev0"
  source_template: ".specify/templates/commands/implement.md"
---


<!--
  CLAUDE CODE NOTE
  ---------------
  Replaces Codex `/speckit-implement`. Differences:

  - Codex's `check-prerequisites.ps1` is replaced with direct Read in step 1.
  - Codex's "Mandatory Post-Execution Hooks" with EXECUTE_COMMAND: are
    replaced with a textual recommendation (TaskUpdate on tracked items).
  - The recommended execution path uses TaskCreate/TaskUpdate on the
    `.specify/integration.json` `feature_directory` tasks.md as the
    source of truth, with TaskList polling to track progress.
  - Optional specs (agents, workflows) may supplement steps via the
    Agent tool or parallel subagents (worktree isolation only when
    needed for concurrent file mutations).
-->


## User Input

```text
$ARGUMENTS
```

## Pre-Execution

1. Read `.specify/integration.json` — pick `feature_directory` (e.g., `specs\002-neo4j-graphql-migration`).
2. Confirm `tasks.md`, `plan.md`, `spec.md` exist for that directory.
3. Read `.claude/settings.json`. Note any `PreToolUse` or `PostToolUse` hooks that may affect shell/edit invocations; surface them in step 3 and let the user decide whether to disable them for this run.

## Outline

1. Resolve active feature directory. Derive absolute paths:

   - SPEC = FEATURE_DIR/spec.md
   - PLAN = FEATURE_DIR/plan.md
   - TASKS = FEATURE_DIR/tasks.md
   - DATA_MODEL = FEATURE_DIR/data-model.md (if exists)
   - CONTRACTS = FEATURE_DIR/contracts/* (if exists)
   - RESEARCH = FEATURE_DIR/research.md (if exists)
   - QUICKSTART = FEATURE_DIR/quickstart.md (if exists)
   - CONSTITUTION = .specify/memory/constitution.md

   Abort with a clear message if any required file is missing; tell the user which prerequisite skill to run.

2. **Checklists status** (if FEATURE_DIR/checklists/ exists):

   - Glob `**/*.md` under checklists/.
   - For each checklist file: count `- [ ]` vs `- [X]`/`[x]`.
   - Render a status table.
   - If any checklist is incomplete: STOP and AskUserQuestion whether to proceed.
   - If all complete: proceed.

3. Load implementation context:

   - Read FEATURE_DIR/tasks.md (task list, phases, dependencies, parallel markers `[P]`, file paths).
   - Read FEATURE_DIR/plan.md (tech stack, architecture, file structure).
   - If present, read FEATURE_DIR/data-model.md, contracts/, research.md, quickstart.md.
   - If present, read .specify/memory/constitution.md for governance constraints.

4. **Project Setup Verification** (use Glob to detect, then Edit/Write the relevant ignore file):

   - Is this a git repo? (`git rev-parse --git-dir` via Bash — if it fails skip ignore checks)
   - Dockerfile/Docker plan present → ensure .dockerignore covers needed paths
   - eslint config present → ensure ignores is exhaustive
   - .prettierrc present → ensure .prettierignore
   - package.json present → .npmignore if publishing
   - Terraform / Helm / Kubernetes files present → corresponding ignore files

   Append missing critical patterns only — never overwrite.

   **Common patterns by technology** (from plan.md tech stack):

   - Node/TypeScript: `node_modules/`, `dist/`, `build/`, `*.log`, `.env*`
   - Python: `__pycache__/`, `*.pyc`, `.venv/`, `venv/`, `dist/`, `*.egg-info/`
   - Universal: `.DS_Store`, `Thumbs.db`, `*.tmp`, `*.swp`, `.vscode/`, `.idea/`

5. Parse tasks.md:

   - Task phases (Setup / Foundational / User Stories / Polish)
   - Sequential vs parallel rules (`[P]` markers)
   - Task details (ID, description, file paths)
   - Execution flow + dependencies

6. Execute implementation:

   - Phase-by-phase: complete each phase before the next.
   - Respect dependencies. Parallel tasks (`[P]`) can run in parallel against different files.
   - Follow TDD discipline (test tasks first, verify failure, then implement).
   - File-based coordination: tasks touching the same files run sequentially.
   - Validate each phase completion before proceeding.

7. Implementation rules:

   - Setup first.
   - Tests before code.
   - Core development (models, services, CLI, endpoints).
   - Integration (DB connections, middleware, logging, external services).
   - Polish + validation.

8. Progress tracking:

   - Report progress after each task.
   - Halt on non-parallel task failure.
   - For parallel `[P]` tasks, continue with successes and report failures.
   - Clear error message with debug context.
   - **IMPORTANT**: After completing each task, mark it `[X]` in tasks.md (Edit) AND on the TaskList tracker (`TaskUpdate`).

9. Completion validation:

   - Verify all required tasks completed.
   - Features match the original specification.
   - Tests pass (within runtime limits of this environment).
   - Implementation follows the technical plan.

If at any step the user signals stop (Stop hook, Agent stop, interjection), halt cleanly, leave tasks.md marker state consistent with what was actually done, and report partial completion.

## Post-Execution

After completion, no Codex-style mandatory hook fires. Instead:

- Surface `.claude/settings.json` `Stop` hook commands as recommendations.
- Recommend the user run a final validation pass (`speckit-analyze`) to confirm consistency post-implementation.
- Output completion summary with count of completed tasks, files touched, and any deferred items.

## Done When

- [ ] All tasks in tasks.md completed and marked `[X]`
- [ ] Implementation validated against specification, plan, and test coverage
- [ ] Completion reported with summary of completed work
