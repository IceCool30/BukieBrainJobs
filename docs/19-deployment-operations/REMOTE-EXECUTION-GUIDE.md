# BukieBrainJobs Execution Guide: Local Windows Workstation, Vercel, and GitHub

This guide is the canonical instruction manual for developers and AI agents working on this repository. The earlier Termux, Google Cloud Shell, GitHub Codespaces, and Colab workflow is retired.

---

## 1. Primary Workstation

- Run on the Windows PC checkout with Node.js 24 LTS and npm 11.x workspaces.
- Install, lint, type-check, tests, and builds run locally from the repository root.
- Do not use the retired `gcheck`, `gbuild`, `gtest`, `gsync`, `gexec`, `gvibe`, `gssh`, `ctest`, `cbuild`, or `cssh` wrappers. They are not part of the active workflow.

---

## 2. Command Reference

| Command | Action | Example |
|---|---|---|
| `npm install` | Installs workspace dependencies. | `npm install` |
| `npm run dev` | Starts the Next.js dev server on port 3000. | `npm run dev` |
| `npm run type-check` | Type-checks `apps/web`, `packages/utils`, `packages/validation`, `packages/api-types`, and `packages/types`. | `npm run type-check` |
| `npm run lint` | Runs ESLint for `apps/web`. | `npm run lint` |
| `npm test` | Runs the web, utils, and validation test suites. | `npm test` |
| `npm run test --workspace=apps/web -- <path>` | Runs a focused Vitest file or pattern. | `npm run test --workspace=apps/web -- app/jobs/JobsScreen.test.tsx` |
| `npm run build` | Builds the Next.js production app, including the service worker. | `npm run build` |
| `npm run start` | Starts the local production server after a build. | `npm run start` |
| `python scripts/check-production-standards.py` | Scans production source files for swallowed exceptions, raw logging, and related standards. | `python scripts/check-production-standards.py` |
| `bash scripts/check-skill-gate.sh` | Verifies the mandatory skill gate in `AGENTS.md`, `CLAUDE.md`, and `.clinerules`. | `bash scripts/check-skill-gate.sh` |
| `node --test scripts/check-skill-gate.test.mjs` | Runs the skill gate guard regression tests. | `node --test scripts/check-skill-gate.test.mjs` |
| `gh pr checks <pr#>` | Shows GitHub checks and Vercel deployment status. | `gh pr checks 42` |

---

## 3. Development and Verification Loop

1. **Edit locally** in the active checkout.
2. **Run focused tests** for the changed area while iterating.
3. **Run the full gates** before committing:
   ```bash
   python scripts/check-production-standards.py
   npm run type-check
   npm run lint
   npm test
   npm run build
   ```
4. **Inspect PWA output** when `next.config.mjs` or precache logic changes. Check that `apps/web/public/sw.js` uses forward-slash URLs, only allowlisted public images, and includes the `/offline` entry.
5. **Verify runtime behavior** by starting the local production server and checking the affected routes and response headers:
   ```bash
   npm run start
   ```
6. **Commit and push** to the active branch:
   ```bash
   git add <files>
   git commit -m "type: summary"
   git push origin <branch>
   ```

---

## 4. GitHub CLI Integration

GitHub CLI is authenticated as `IceCool30`.

- Check pull request checks, including Vercel:
  ```bash
  gh pr checks <pr-number>
  ```
- View pull request status rollup:
  ```bash
  gh pr view <pr-number> --json statusCheckRollup
  ```
- Check workflow runs:
  ```bash
  gh run list --branch <branch>
  ```
- Inspect failed run logs:
  ```bash
  gh run view <run-id> --log-failed
  ```

---

## 5. Vercel Deployments

- Vercel is connected directly to the `IceCool30/BukieBrainJobs` repository.
- Every push to a branch generates a Vercel deployment, and every push to `main` generates a production deployment.
- Do not run bare unauthenticated `vercel` commands. Inspect deployment status with `gh pr checks <pr-number>`.
- If manual CLI access is required, pass `--token <token>` or set `VERCEL_TOKEN`.

---

## 6. Known Environment Notes

- **GitHub Actions billing lock**: Workflows fail at the account billing lock before jobs start. This is an owner billing issue, not a code failure. Vercel native integration still deploys successfully.
- **Preview reachability**: `*.vercel.app` can be unreachable from some Nigerian networks. The local production server at `http://localhost:3000/` remains the working preview.
- **Untracked environment files**: Root `.env` and other local environment files stay untracked and must never include committed secrets.
