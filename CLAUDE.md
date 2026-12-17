# BukieBrainJobs Claude Code Project Guidelines

## 1. Local Workstation
- **Primary Workstation**: Windows PC with Node.js 24 LTS and npm 11.x workspaces. Run install, lint, type-check, tests, and builds locally on this machine.
- **Cloud Shell Retired**: The earlier Termux, Google Cloud Shell (`gcheck`, `gbuild`, `gtest`, `gsync`, `gexec`), GitHub Codespaces, and Colab workflow is retired. Do not depend on those wrappers or remote paths.

## 2. Core Commands
- **Install**: `npm install`
- **Dev**: `npm run dev`
- **Typecheck**: `npm run type-check`
- **Lint**: `npm run lint`
- **Test**: `npm test` or `npm run test --workspace=apps/web -- <path>`
- **Build**: `npm run build`
- **Production Start**: `npm run start`
- **Production Standards Guard**: `python scripts/check-production-standards.py`
- **Skill Gate Guard**: `bash scripts/check-skill-gate.sh`

## 3. The Verification Pipeline
Whenever you modify code, follow this exact sequence:
1. **Edit locally**: Edit files in the active checkout.
2. **Focused tests**: Run the relevant test file while iterating.
3. **Full gates**: Run the production standards guard, `npm run type-check`, `npm run lint`, `npm test`, and `npm run build`.
4. **Runtime checks**: Start the local production server when behavior or headers changed and verify the affected routes.
5. **Commit & Push**: `git add <files> && git commit -m "..." && git push origin <branch>`. Inspect Vercel and CI status with `gh pr checks <pr#>` and `gh pr view <pr#> --json statusCheckRollup`.

## 4. GitHub & Vercel Integration
- **GitHub CLI (`gh`)**: Authenticated as `IceCool30`. Use `gh pr checks <pr#>`, `gh run list --branch <branch>`, and `gh run view <run-id> --log-failed`.
- **Vercel Deployments**: Vercel triggers automatically on `git push origin <branch>` via GitHub integration. Do not attempt unauthenticated `vercel` CLI commands. If CLI access is needed, supply `--token <token>` or export `VERCEL_TOKEN=<token>`.
- **GitHub Actions Note**: Workflows fail at the account billing lock before jobs start. That is an owner billing issue, not a code failure.
- **Reference**: Detailed troubleshooting and workflow patterns in `docs/19-deployment-operations/REMOTE-EXECUTION-GUIDE.md`.

## 5. Engineering Standards
- **Mandatory Approval**: NEVER delete, move, or reorganize files without explicit confirmation.
- **TDD Rigor**: Write failing tests before implementation (RED -> GREEN -> REFACTOR).
- **Mr. Solomon Voice**: Direct, human, clear, anti-generic. No corporate slop, no fake enthusiasm, no em dashes.
- **Canonical Context Map**: Consult `AGENTS.md` and `docs/specs/` for architectural boundaries.

## 6. Mandatory Skill Gate (Every Task, No Exceptions)

Before the first edit, load the eleven skills below from `.agents/skills/<skill>/SKILL.md`. Print the declaration in your reply. For each skill, use `APPLIED` or replace it with `OUT OF SCOPE` and a specific reason in parentheses. For example, use `OUT OF SCOPE (no component changes)` for shadcn on a database-only task. Never mark a skill applied just because you read it.

Every editing agent, including a delegated worker, must declare all eleven. Include the gate in delegated instructions. Repeat it when the task changes. If the gate was missed, stop and complete it before continuing. A missing or incomplete declaration blocks review.

```text
SKILL GATE
- mr-solomon-nine-command-engineering-loop: APPLIED
- mr-solomon-natural-voice: APPLIED
- bukiebrainjobs-content-style: APPLIED
- bukiebrainjobs-outlier-design-system: APPLIED
- bukiebrainjobs-experience-standards: APPLIED
- gemini-frontend-design: APPLIED
- shadcn: APPLIED
- emil-design-eng: APPLIED
- web-design-guidelines: APPLIED
- agent-skills-test-driven-development: APPLIED
- human-production-engineering: APPLIED
GATE PASSED
```

Use the engineering loop for the task and Mr. Solomon's voice for all writing. Apply the other skills to the work they cover. The shadcn skill does not authorize installing a library or replacing a working native control. Outlier and the live CSS remain the visual authority.

Before review, run `bash scripts/check-skill-gate.sh` and `node --test scripts/check-skill-gate.test.mjs`. The guard checks the project skill files and the declarations, not the contents of a chat reply. Review the actual declaration separately. See `AGENTS.md` for scope and specialist tools.
