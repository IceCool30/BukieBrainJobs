# BukieBrainJobs Development Standards & Context Map

This file defines the standards and operational map every contributor must follow when working in this repository.

## Repository Overview
- **Project Name**: BukieBrainJobs
- **Architecture**: npm workspaces from the repository root, orchestrated by root npm scripts with no build orchestrator
- **Primary Languages and Runtimes**: TypeScript 5.7, Node.js 24 LTS, Next.js 15.5, React 19, Tailwind CSS v4, Prisma v6, Zustand v5, Vitest v4
- **Workspaces Layout**:
  - `apps/web`: Next.js 15 App Router web application and PWA
  - `packages/types`: Shared domain types and TypeScript contracts
  - `packages/validation`: Shared Zod validation schemas
  - `packages/ui`: Shared design tokens, UI primitives, and components
  - `packages/db`: Prisma database client, schema, and migrations
  - `packages/store`: Zustand client state management
  - `packages/utils`: Shared utilities and formatting helpers
  - `packages/api-types`: Shared network API contracts
  - `services/socket-server`: Real-time socket service

## Core Commands
- **Install**: `npm install`
- **Dev (Web)**: `npm run dev` (runs `apps/web` on port 3000)
- **Typecheck**: `npm run type-check`
- **Lint**: `npm run lint`
- **Test**: `npm test` or `npm run test --workspace=apps/web -- <path>`
- **Build**: `npm run build`
- **Production Start**: `npm run start`
- **Production Standards Guard**: `python scripts/check-production-standards.py`
- **Skill Gate Guard**: `bash scripts/check-skill-gate.sh` (on Windows, run through the Git for Windows Bash, since `bash` is not on this workstation's PATH by default)
- **Skill Gate Regression Tests**: `node --test scripts/check-skill-gate.test.mjs` (same Git for Windows Bash requirement, because the test spawns `bash`)
- **Database Generate**: `npm run db:generate`
- **PR Checks / Vercel**: `gh pr checks <pr#>` and `gh pr view <pr#> --json statusCheckRollup`
- **Loop Status**: `bash scripts/nine-status.sh` or `npm run loop:status`
- **Execution Guide**: `docs/19-deployment-operations/REMOTE-EXECUTION-GUIDE.md`

## Environment & Execution Constraints
- **Primary Workstation**: Windows PC with Node.js 24 LTS and npm 11.x workspaces. Run install, lint, type-check, tests, and builds locally on this machine.
- **Cloud Shell Retired**: The earlier Termux, Google Cloud Shell (`gcheck`, `gbuild`, `gtest`, `gsync`, `gexec`, `gvibe`, `gssh`), GitHub Codespaces, and Colab workflow is retired. Do not depend on those wrappers or remote paths.
- **Execution Pipeline**:
  1. Edit files locally.
  2. Run the focused test file while iterating.
  3. Run `python scripts/check-production-standards.py`, `npm run type-check`, `npm run lint`, `npm test`, and `npm run build`.
  4. When PWA precache or build config changes, inspect `apps/web/public/sw.js` for forward-slash URLs, the image allowlist, and the `/offline` entry.
  5. For runtime changes, start the local production server (`npm run start`) and verify critical routes and response headers.
  6. Commit and push to the active branch. Vercel triggers automatically on push via GitHub integration. Inspect deployment results with `gh pr checks <pr#>`.
- **GitHub Actions Note**: Workflows fail at the account billing lock before jobs start. That is an owner billing issue, not a code failure. Vercel native integration is unaffected.
- **Vercel Deployments**: Do not run unauthenticated `vercel` CLI commands; rely on the GitHub integration and inspect deployment results with `gh pr checks <pr#>`. If CLI access is needed, supply `--token <token>` or export `VERCEL_TOKEN=<token>`.
- **Safety Protocols**: Never delete, move, or reorganize files or directories without explicit user confirmation.
- **System 1 High-Speed Coprocessor**:
  - Acts as an ultra-fast, read-only scout, indexer, and navigator (running on Gemini Flash Lite). Handles file slicing, log distillation, monorepo routing, and rule verification.
  - The primary agent retains 100% authority and responsibility over architectural design, reasoning, and code implementation. System 1 never replaces top-model reasoning; it strips away noise so the top model executes with maximum intelligence, speed, and context efficiency.

## Conventions & Standards
- **Voice**: Mr. Solomon Natural Voice across all copy, commits, PRs, and documentation. Never use em dashes.
- **Customer-Facing Content**: Whenever customer-facing content is written, it must activate, first, `mr-solomon-natural-voice` and `bukiebrainjobs-content-style`. These are the two mandatory skills that must be used together for any customer-facing copy.
- **Visual**: `.agents/skills/bukiebrainjobs-outlier-design-system/SKILL.md` is the sole current visual authority for web/PWA and links to the complete upstream engine for deeper token and component rationale. Apply this project's customized local rules and live CSS, not the upstream source design verbatim. Feature specifications govern product behavior, THEME-001 controls dark/light mechanics and toggle placement, and native screen restyling remains separately scoped.
- **Quality**: Anti-generic guardrails strictly enforced (zero slop: no generic icons, taglines, captions, explainers, subheadlines, fake cheerleading, or unsupported absolute claims).
- **Data Integrity**: Production-first architecture with deterministic mock data. Never fabricate rates, coordinates, ratings, verification results, or booking confirmations.
- **Senior Production Engineering Standards**: Strictly enforce human-grade engineering standards across all code: zero swallowed exceptions, mandatory ACID transactions with rollback, structured contextual logging (no raw `console.log` or `print`), idempotency keys on write calls, explicit network timeouts, and concurrency-safe queries.

## Engineering Loop State (The 9 Commands)
- **Governing Operating System**: `mr-solomon-nine-command-engineering-loop` governs every task (both large features and small fixes) via phase isolation (`/scope`, `/audit`, `/architect`, `/develop`, `/check`, `/test`, `/document`, `/sync`, `/debug`).
- **Active Phase**: Web and PWA focus active (native mobile app removed per CEO direction and deferred to a future build); ready for Phase 5 Backend & Database Integration (Reserved for Mr. Solomon).
- **Active Slice**: Web and PWA focus cleanup (removed `apps/mobile`, Capacitor config, and mobile-only docs and media while retaining `apps/web` and shared `packages/*`).
- **Current Product Baseline**: BW-010 Dispute Handling & Support Interface (Item 3.4, PR #67) merged at `abeb9a4`, completing Phase 3 of the web marketplace lifecycle (100% complete); prior baseline BW-009 Post-Job Completion & Escrow Release (Item 3.3, PR #65) merged at `05944bb` with quote fix at `5fc9278`. The repository now ships the Next.js website and PWA alongside shared workspace packages.
- **Next Product Slice**: Reserved for Mr. Solomon: Phase 5 Backend & Database Integration (production PostgreSQL migrations, Prisma client binding, and settlement webhooks).
- **Loop State Files**:
  - Scope: `docs/scope.md`
  - Master Checklist: `docs/master-checklist.md`
  - Context Map: `AGENTS.md`
  - Specifications: `docs/specs/`
  - Verification Log: `docs/check-log.md`
  - Changelog: `CHANGELOG.md`

## Mandatory Skills: Load and Apply on Every Task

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

Before review, run `bash scripts/check-skill-gate.sh` and `node --test scripts/check-skill-gate.test.mjs`. The guard checks the project skill files and the declarations, not the contents of a chat reply. Review the actual declaration separately.

| Skill | Path | Apply when |
|---|---|---|
| `mr-solomon-nine-command-engineering-loop` | `.agents/skills/mr-solomon-nine-command-engineering-loop/SKILL.md` | Primary operating system for all tasks: planning, architecture spec, development loop, verification, documentation, or debugging phase. |
| `mr-solomon-natural-voice` | `.agents/skills/mr-solomon-natural-voice/SKILL.md` | Required for all communications, documentation, and (first) for all customer-facing content. |
| `bukiebrainjobs-content-style` | `.agents/skills/bukiebrainjobs-content-style/SKILL.md` | Customer-facing copy, marketplace terminology, and microcopy (must be applied together with `mr-solomon-natural-voice`). |
| `bukiebrainjobs-outlier-design-system` | `.agents/skills/bukiebrainjobs-outlier-design-system/SKILL.md` | Sole current visual authority for web/PWA tokens, typography, surfaces, geometry, Outlier components, and responsive patterns. Links to the complete upstream engine for broader rationale, while the local adaptation, live CSS, feature specifications, and THEME-001 control implementation here. Native screen restyling is deferred. |
| `bukiebrainjobs-experience-standards` | `.agents/skills/bukiebrainjobs-experience-standards/SKILL.md` | Any customer-facing UI, copy, motion, responsive layout, component, accessibility, or interaction work. |
| `gemini-frontend-design` | `.agents/skills/gemini-frontend-design/SKILL.md` | Any visual composition, layout, typography, motion, imagery, or full-page design critique work. Supplies the craft and anti-cliché rules. Brand palette, typefaces, radii, and surfaces still come from the Outlier skill and the live tokens in `apps/web/app/globals.css`. |
| `shadcn` | `.agents/skills/shadcn/SKILL.md` | Component selection, composition and accessible control patterns. Prefer native elements and existing components. |
| `emil-design-eng` | `.agents/skills/emil-design-eng/SKILL.md` | Press and hover feedback, menu placement, interruptible transitions and reduced motion. |
| `web-design-guidelines` | `.agents/skills/web-design-guidelines/SKILL.md` | Review changed web and PWA screens for keyboard access, semantics, forms, focus and responsive behavior. Verify in a browser. |
| `agent-skills-test-driven-development` | `.agents/skills/agent-skills-test-driven-development/SKILL.md` | Any logic change, bug fix, behavior modification, or new feature implementation. |
| `human-production-engineering` | `.agents/skills/human-production-engineering/SKILL.md` | Enforce senior human production code quality: zero swallowed exceptions, mandatory ACID transactions, structured observability, concurrency safety, and bounded timeouts. |

**Design precedence.** Outlier and `apps/web/app/globals.css` control the brand. THEME-001 controls theme behavior. Gemini guides composition and imagery. Use shadcn for component patterns, Emil for interaction details and Vercel for the final interface review. None of these tools can change the approved tokens or product rules. See `docs/02-design-system/DESIGN-CANONICALIZATION.md`.

**Specialist skills outside the gate.** Use `reverse-engineer-anything` for requested analysis of shipped artifacts or runtime evidence, not ordinary repository work. Use `ui-ux-pro-max` for additional pattern research when the project standards do not answer a design question. Neither requires a declaration line or an engine installation for routine work.

### Universal Skills Directory & Installation Reference

This directory includes specialist tools. Use the mandatory table above to decide what to declare. Load the local copies first. Do not install external engines to satisfy the gate.

| Skill | Canonical Repository / Source | Scope & Trigger | Installation / Activation Command |
|---|---|---|---|
| `reverse-engineer-anything` (REA) | [morluto/rea](https://github.com/morluto/rea) (npm: `rea-agents`) | APK audits, network HAR captures, external API reverse engineering, minified production bundles, opaque native debugging | `npx -y rea-agents@latest setup -y --client antigravity`<br/>(or `bun add -g rea-agents && rea setup`)<br/>Verify: `rea mcp doctor` |
| `mr-solomon-nine-command-engineering-loop` | BukieBrainJobs Skill Suite | Governing operating system for all 9 development phases (`/scope` to `/debug`) | Active in `.agents/skills/mr-solomon-nine-command-engineering-loop/` |
| `mr-solomon-natural-voice` | BukieBrainJobs Skill Suite | Human-standard tone across all communication, PRs, docs, and customer copy (no corporate fluff, no em dashes) | Active in `.agents/skills/mr-solomon-natural-voice/` |
| `bukiebrainjobs-content-style` | BukieBrainJobs Skill Suite | Marketplace terminology, microcopy, UI labels, trust language (paired with `mr-solomon-natural-voice`) | Active in `.agents/skills/bukiebrainjobs-content-style/` |
| `bukiebrainjobs-experience-standards` | BukieBrainJobs Skill Suite | Customer-facing UI, motion language, accessibility, responsive design | Active in `.agents/skills/bukiebrainjobs-experience-standards/` |
| `ui-ux-pro-max` | BukieBrainJobs Skill Suite | Visual design intelligence, component hierarchy, typography, design tokens | Active in `.agents/skills/ui-ux-pro-max/` |
| `agent-skills-test-driven-development` | [agent-skills-tdd](https://github.com/obra/superpowers) | Test-driven development for all logic changes, bug fixes, and new features | Active in `.agents/skills/agent-skills-test-driven-development/` |
| `bukiebrainjobs-outlier-design-system` | [Local canonical adaptation](.agents/skills/bukiebrainjobs-outlier-design-system/SKILL.md); [complete upstream engine](https://github.com/IceCool30/outlier-ai-visual-skill-engine) | Web/PWA Outlier visual system and direct links to its full source files. The local adaptation, live CSS, feature specifications, and THEME-001 govern this project's implementation. | Active in `.agents/skills/bukiebrainjobs-outlier-design-system/` |
| `human-production-engineering` | [IceCool30/human-production-engineering-skill](https://github.com/IceCool30/human-production-engineering-skill) | Senior human-grade production engineering: zero swallowed exceptions, ACID transactions, structured logging, concurrency, and bounded timeouts | Active in `.agents/skills/human-production-engineering/` |
| `gemini-frontend-design` | [IceCool30/demolab-frontend-skill](https://github.com/IceCool30/demolab-frontend-skill) (upstream: `google-gemini/demolab`) | Layout, composition, typography discipline, imagery direction, motion, and full-page visual critique for any customer-facing screen | Active in `.agents/skills/gemini-frontend-design/` |
| `shadcn` | [Source](https://ui.shadcn.com/docs/skills) | Component selection, composition and accessible control patterns. Prefer native elements and existing components. | `.agents/skills/shadcn/SKILL.md` |
| `emil-design-eng` | [Source](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng) | Press and hover feedback, menu placement, interruptible transitions and reduced motion. | `.agents/skills/emil-design-eng/SKILL.md` |
| `web-design-guidelines` | [Source](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | Review changed web and PWA screens for keyboard access, semantics, forms, focus and responsive behavior. Verify in a browser. | `.agents/skills/web-design-guidelines/SKILL.md` |



## Before changing anything

1. Read `README.md`.
2. Read `CONTRIBUTING.md`.
3. Read `docs/00-governance/SOURCE-OF-TRUTH.md`.
4. Read `docs/00-governance/LEGACY-SOURCE-BOUNDARY.md`.
5. Read `docs/02-design-system/DESIGN-CANONICALIZATION.md` when the task touches visual design.
6. Read `docs/02-design-system/LIVE-EXPERIENCE-STANDARD.md` and its bundled skill before any customer-facing design, copy, motion, or interface implementation.
7. Select and read any specialist skill that matches the task, including testing and browser-runtime verification where the change needs it.
8. Read the relevant product, design and technical specifications for the task.
9. Inspect the existing repository before creating files or changing architecture.
10. Check the decision log for related decisions.

## Authority

Do not invent requirements when an approved project document already defines them.

The approved live BukieBrainJobs experience governs practical product patterns, task hierarchy, imagery, interaction behavior, motion, responsive density, and customer-facing copy. `docs/02-design-system/LIVE-EXPERIENCE-STANDARD.md` and its bundled experience skill define how to preserve those patterns. For web/PWA visual tokens and appearance, use `.agents/skills/bukiebrainjobs-outlier-design-system/SKILL.md`; native screen restyling remains deferred.

`docs/specs/THEME-001-light-dark-toggle.md` governs theme behavior, persisted preference, and toggle placements. `DESIGN.md` is retained as historical source material and may inform layout only where it does not conflict with the Outlier skill or current product requirements. Its legacy product-language passages are governed by `docs/02-design-system/DESIGN-CANONICALIZATION.md`.

Approved BukieBrainJobs product specifications govern product behavior, terminology and user experience.

The approved technical specification governs architecture unless a newer, explicitly approved technical decision supersedes it.

Historical research and project exports are context, not current product authority.

## Required behavior

- Keep changes scoped to the requested task.
- Reuse approved components and packages.
- Put shared contracts and business rules in shared packages where the architecture requires them.
- Keep secrets out of source control.
- Add or update focused tests for changed behavior. For a bug, add a reproduction test before the fix.
- Verify browser-facing work in a real browser or the strongest available equivalent, with visual and runtime evidence recorded proportionately.
- Preserve accessibility requirements.
- Preserve responsive behavior.
- Update documentation when behavior, architecture or decisions change.
- Record material architectural decisions before implementing them.

## Do not

- Start implementation from a vague feature request when a specification is missing.
- Treat historical terminology or research as current product requirements.
- Change the technology stack silently.
- Introduce a new design language or override the approved live experience without an explicitly recorded decision.
- Duplicate shared types or validation rules between apps.
- Add arbitrary colors or typography values when a design token exists.
- Commit generated secrets, local environment files or credentials.
- Perform broad refactors unrelated to the task.
- Delete documentation to make a task appear complete.

## Feature workflow

```text
Product decision
  -> Product specification
  -> Applicable skills and product context
  -> UX/UI requirements (Outlier skill for web/PWA, THEME-001 for theme behavior, feature specs for product UX)
  -> Focused proof of changed behaviour
  -> Design and implementation
  -> Tests and browser-runtime verification where relevant
  -> Security / accessibility / performance review
  -> Preview deployment
  -> Human approval
  -> Merge to main
```

If a required artifact is missing, stop and identify the gap rather than guessing.

## Completion report

For every substantive change, report:

- What changed
- Why it changed
- Files affected
- Tests run
- Security considerations
- Accessibility considerations
- Documentation updated
- Known limitations
