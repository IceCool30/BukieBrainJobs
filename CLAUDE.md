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

These ten skills are required on every task. They are load-bearing rules, not suggestions:

`mr-solomon-nine-command-engineering-loop`, `mr-solomon-natural-voice`, `bukiebrainjobs-content-style`, `bukiebrainjobs-outlier-design-system`, `bukiebrainjobs-experience-standards`, `ui-ux-pro-max`, `agent-skills-test-driven-development`, `reverse-engineer-anything`, `human-production-engineering`, `gemini-frontend-design`

**The gate:**

1. **Load before you touch anything.** Do not create, edit, or delete any file until all ten skills have been loaded through the skills tool and triaged. Reading these rules is not loading a skill. `AGENTS.md` names the paths.
2. **Declare before the first edit.** Print this block in your reply before any file change:

```
SKILL GATE
- mr-solomon-nine-command-engineering-loop: APPLIED
- mr-solomon-natural-voice: APPLIED
- bukiebrainjobs-content-style: OUT OF SCOPE (no customer-facing copy in this task)
- bukiebrainjobs-outlier-design-system: APPLIED
- bukiebrainjobs-experience-standards: APPLIED
- ui-ux-pro-max: APPLIED
- agent-skills-test-driven-development: APPLIED
- reverse-engineer-anything: OUT OF SCOPE (no compiled artifacts, runtime captures, or external API analysis)
- human-production-engineering: APPLIED
- gemini-frontend-design: APPLIED
GATE PASSED
```

3. **Every line is required.** A missing line fails the gate the same as a skipped skill. No silent omission.
4. **`OUT OF SCOPE` needs a real reason.** "Not relevant" is not a reason. "No customer-facing copy in this diff" is. If you cannot say why it is out of scope, it is in scope.
5. **`mr-solomon-nine-command-engineering-loop` and `mr-solomon-natural-voice` are almost never out of scope.** The first governs the task itself, the second governs everything you write.
6. **Re-gate on task change.** A new task, or a materially different task, runs the gate again.
7. **If work already started without the gate, stop.** Load, declare, then continue from where you are.
8. **Every agent, no exceptions.** Primary agent, subagent, teammate, spawned worker. Whoever edits, declares. When you spawn a subordinate, put this gate in its system prompt.
9. **A task is not finished while the gate is unpassed.** An unpassed gate makes any result inadmissible for review.
10. **Verify the gate, do not just claim it.** Run `bash scripts/check-skill-gate.sh` from the repository root. It fails loudly if any rule file lost the gate or dropped one of the ten skills. Run it before review, and treat a failure as a blocker for the task, not a warning.
