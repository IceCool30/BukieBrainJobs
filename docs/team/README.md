# BukieBrainJobs Agent Team

## Mission

Harden the website and PWA to production quality before launch. Find weaknesses, fix them, and leave evidence for every change. The team works locally in T3 Code and does not push to GitHub until the owner approves.

## Scope

In scope:

- `apps/web`
- `packages/ui`
- `packages/types`
- `packages/validation`
- `packages/utils`
- `packages/store`
- `docs`
- root tooling and workflows

Out of scope for this phase:

- `packages/db`
- Prisma schema, migrations, seed
- authentication and session behavior
- payments and escrow settlement
- API contracts that require a database
- `services/socket-server`
- native apps

If a finding sits in an out-of-scope area, record it in `docs/team/issues.md` and leave it alone.

## Roster and replacements

| Role | Primary | Backup | Third fallback |
|---|---|---|---|
| Orchestrator | DeepSeek V4.1 Flash Free `max` | Tidepool Alpha Free `max` | Beam Free `max` |
| Architect | Tidepool Alpha Free `max` | Beam Free `max` | DeepSeek V4.1 Flash Free `max` |
| Implementer A | Tidepool Alpha Free `high` | Beam Free `high` | Flint 40B Free `high` |
| Implementer B | Beam Free `high` | Flint 40B Free `high` | Tidepool Alpha Free `high` |
| Fixer | Hy4 flash Free `high` | MiMo-V2.6-Flash Free | Flint 40B Free `medium` |
| Bulk | Nemotron 3.5 Lightning Free | MiMo-V2.6-Flash Free | Iceman Free |
| Vision | Nemotron 3.5 Super VL Free `high` | Gemini 3.8 Flash `high` | none, escalate |
| Reviewer | Gemini 3.8 Flash `high` | DeepSeek V4.1 Flash Free `max` | human review |

The reviewer backup loses model-family independence. Any slice reviewed only by the backup reviewer gets a human review before merge.

## Replacement protocol

1. Probe the model at the start of a run with a short request. Do not assume a free model is available.
2. One transient failure gets a retry with backoff. Two failures in the same run means swap to the backup.
3. The replacement reads `docs/team/state.md` and the latest `docs/team/runs/<slice>/report.md` before doing anything.
4. The replacement continues from the last verified step. It does not restart finished work.
5. Record the swap, the reason, and the new model in `docs/team/state.md`.
6. If the orchestrator is the model that failed, the backup orchestrator takes over the thread and follows the same rule.

No agent relies on its own memory. The files are the source of truth.

## Work protocol

- One slice per branch. Branch name: `team/<issue-id>-<short-name>`.
- One worktree per writer. Writers never share a checkout.
- One writer per path glob per slice. The orchestrator records the ownership in the slice spec before work starts.
- Local commits only. No push, no GitHub issue, no pull request until the owner approves.
- Every child prints the `SKILL GATE` block before its first edit.
- Every child writes `docs/team/runs/<slice>/report.md` with the exact commands it ran.
- Customer-facing copy follows `mr-solomon-natural-voice` and `bukiebrainjobs-content-style`.
- Visual work follows `bukiebrainjobs-outlier-design-system`, `bukiebrainjobs-experience-standards`, and THEME-001.

## Verification ladder

1. Worker: `npm run type-check`, focused Vitest, `git diff --check`.
2. Orchestrator: `npm run lint`, full test suite, production build on Google Cloud Shell.
3. Reviewer: cold diff review against the spec and the project standards.
4. Vision: screenshots for any visual change, both themes, phone and desktop.
5. Owner: final approval, then push and open the real pull request.

## Rate limits

- Maximum three concurrent writers.
- Backoff on throttling: 30 seconds, 2 minutes, 5 minutes, then swap model.
- Paid Gemini is reserved for review and the vision fallback.
- A model that fails twice in one run is replaced, not retried again.

## Design phase

The design overhaul waits for the owner to install the design skill. Design drift can be audited now. Token replacement and visual changes wait until the skill is installed, so the team does not invent a competing system.

## Files

- `docs/team/state.md`: resumable run state.
- `docs/team/issues.md`: local issue register.
- `docs/team/ownership.md`: path ownership rules.
- `docs/team/runs/`: one directory per slice, spec, report, review.
- `.opencode/agents/`: portable OpenCode agent definitions. T3 Code applies the same roster through `delegate_task` targets.
