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
- **Typecheck**: `gcheck` (execute `npm run type-check` on Google Cloud Shell)
- **Test**: `gtest [args]` (execute Vitest on Google Cloud Shell) or `ctest` (fallback Codespace)
- **Build**: `gbuild [args]` (execute the Next.js build on Google Cloud Shell) or `cbuild` (fallback Codespace)
- **Remote Sync**: `gsync <branch>` (Google Cloud Shell: fetches and resets to `origin/<branch>`)
- **Remote Exec**: `gexec "<command>"` (execute arbitrary shell command on Google Cloud Shell)
- **Remote SSH**: `gssh` (interactive session on Google Cloud Shell) or `cssh` (fallback Codespace)
- **Vibe on Cloud**: `gvibe` (execute Mistral Vibe on Google Cloud Shell)
- **PR Checks / Vercel**: `gh pr checks <pr#>` and `gh pr view <pr#> --json statusCheckRollup`
- **Database Generate**: `npm run db:generate` (execute on Google Cloud Shell / Codespace)
- **Loop Status**: `bash scripts/nine-status.sh` or `npm run loop:status`
- **Canonical Remote Guide**: `docs/19-deployment-operations/REMOTE-EXECUTION-GUIDE.md`

## Environment & Execution Constraints
- **Local Environment**: Termux on Android. Strict physical RAM limits and aggressive Android Low Memory Killer (LMK).
- **Primary Cloud Compute (100% Free / $0)**: Google Cloud Shell VM via `gcloud cloud-shell ssh` (tied to `solomonogarbukie@gmail.com`).
- **Paid Fallback Compute**: Cloud Codespace `effective-fishstick-x5qwp6wrrp64fxwx` (4 cores, 16 GB RAM, Ubuntu 22.04 LTS).
- **Heavy Compute Sandbox (Google Colab CLI)**:
  - Ephemeral cloud GPU/TPU environments provisioned via the universal `colab` CLI.
  - Dedicated strictly to heavy data operations: Gemini prompt stress-testing, deterministic synthetic seeding, asset/media processing, and dispatch math.
  - Full operational protocol governed by `docs/03-architecture/ARCH-003-GOOGLE-COLAB-COMPUTE-PIPELINE.md`.
- **Execution Pipeline**:
  - NEVER run heavy commands locally on Termux (`npm run build`, `tsc --noEmit`, `npm run type-check`, `npm test`). Doing so triggers Android LMK `SIGKILL` (exit 137).
  - **PRIMARY: Dispatch Builds and Tests to Google Cloud Shell**:
    Always use the free Google Cloud Shell compute layer as the primary execution venue:
    ```bash
    gsync   # Syncs git branch to Google Cloud Shell (resets to origin/<branch>)
    gcheck  # Runs npm run type-check on Google Cloud Shell
    gtest   # Runs npm test on Google Cloud Shell (supports test path args)
    gbuild  # Runs npm run build on Google Cloud Shell (supports build args)
    gexec   # Runs arbitrary command inside ~/BukieBrainJobs on Google Cloud Shell
    gvibe   # Runs vibe CLI on Google Cloud Shell
    gssh    # Opens interactive session on Google Cloud Shell
    ```
  - **The 5-Step Synchronization Pipeline**:
    1. Edit code locally on Termux.
    2. Commit and push from Termux (`git add <files> && git commit -m "..." && git push origin <branch>`).
    3. Sync Google Cloud Shell (`gsync <branch>`).
    4. Run verification on Google Cloud Shell (`gcheck`, `gtest <path>`, `gbuild`).
    5. Check GitHub CI and Vercel preview status on GitHub (`gh pr checks <pr#>`).
  - **Vercel Deployments**: Vercel triggers automatically on `git push origin <branch>` via GitHub integration. Do not run unauthenticated `vercel` CLI commands; inspect deployment results with `gh pr checks <pr#>`. If CLI access is needed, supply `--token <token>` or export `VERCEL_TOKEN=<token>`.
  - **SSH Tunnel Logs**: Output like `Listening on local port [xxxxx]` and `Tunnel stopped` are normal gcloud SSH connection logs. Wait 2 to 5 seconds for remote output.
  - **FALLBACK: Cloud Codespace**:
    Use GitHub Codespaces only when Cloud Shell is unreachable or during maintenance:
    ```bash
    ctest   # Runs npm test on Codespace
    cbuild  # Runs npm run build on Codespace
    cssh    # Opens SSH session to Codespace
    ```
    Codespace Dispatch: `gh codespace ssh -c effective-fishstick-x5qwp6wrrp64fxwx -- "cd /workspaces/BukieBrainJobs && <COMMAND>"`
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

These skills are required for all work in this repository without exception. Load each one at the start of every session and apply it whenever the task falls within its domain. Do not skip, defer, or partially apply these skills.

**This is enforced as a hard gate, not a preference.** Before your first file edit, load all ten through the skills tool, triage each one as `APPLIED` or `OUT OF SCOPE`, and print the `SKILL GATE` block exactly as specified in `.clinerules` section 6 (mirrored in `CLAUDE.md`). The declaration must appear in your reply before any edit. A missing line fails the gate. `OUT OF SCOPE` requires a specific reason, not a vague one. Re-run the gate whenever the task materially changes.

Every agent is bound by this: primary agent, subagent, teammate, spawned worker. Whoever edits, declares. When spawning a subordinate, include the gate in its system prompt.

| Skill | Path | Apply when |
|---|---|---|
| `mr-solomon-nine-command-engineering-loop` | `.agents/skills/mr-solomon-nine-command-engineering-loop/SKILL.md` | Primary operating system for all tasks: planning, architecture spec, development loop, verification, documentation, or debugging phase. |
| `mr-solomon-natural-voice` | `.agents/skills/mr-solomon-natural-voice/SKILL.md` | Required for all communications, documentation, and (first) for all customer-facing content. |
| `bukiebrainjobs-content-style` | `.agents/skills/bukiebrainjobs-content-style/SKILL.md` | Customer-facing copy, marketplace terminology, and microcopy (must be applied together with `mr-solomon-natural-voice`). |
| `bukiebrainjobs-outlier-design-system` | `.agents/skills/bukiebrainjobs-outlier-design-system/SKILL.md` | Sole current visual authority for web/PWA tokens, typography, surfaces, geometry, Outlier components, and responsive patterns. Links to the complete upstream engine for broader rationale, while the local adaptation, live CSS, feature specifications, and THEME-001 control implementation here. Native screen restyling is deferred. |
| `bukiebrainjobs-experience-standards` | `.agents/skills/bukiebrainjobs-experience-standards/SKILL.md` | Any customer-facing UI, copy, motion, responsive layout, component, accessibility, or interaction work. |
| `ui-ux-pro-max` | `.agents/skills/ui-ux-pro-max/SKILL.md` | Any visual design decision, page structure, component quality review, typography, color, animation, or UX pattern. |
| `agent-skills-test-driven-development` | `.agents/skills/agent-skills-test-driven-development/SKILL.md` | Any logic change, bug fix, behavior modification, or new feature implementation. |
| `reverse-engineer-anything` | `.agents/skills/reverse-engineer-anything/SKILL.md` | Any task touching compiled/bundled artifacts, mobile APKs, minified production bundles, HAR network captures, or reverse-engineering external APIs. |
| `human-production-engineering` | `.agents/skills/human-production-engineering/SKILL.md` | Enforce senior human production code quality: zero swallowed exceptions, mandatory ACID transactions, structured observability, concurrency safety, and bounded timeouts. |
| `gemini-frontend-design` | `.agents/skills/gemini-frontend-design/SKILL.md` | Any visual composition, layout, typography, motion, imagery, or full-page design critique work. Supplies the craft and anti-cliché rules. Brand palette, typefaces, radii, and surfaces still come from the Outlier skill and the live tokens in `apps/web/app/globals.css`. |

All mandatory skills must be read before work begins on any substantive task. If a task spans multiple domains, apply all relevant skills together.

**Design precedence.** `bukiebrainjobs-outlier-design-system` and the live tokens in `apps/web/app/globals.css` own brand color, typefaces, radii, surfaces, and theme appearance. `gemini-frontend-design` owns composition, typographic discipline, motion calibration, imagery direction, and the pre-delivery visual critique. Apply the Gemini craft rules inside the existing brand tokens. Never introduce a new palette, font family, or accent to satisfy them. `docs/02-design-system/DESIGN-CANONICALIZATION.md` records the full order.

Two skills are almost never out of scope: `mr-solomon-nine-command-engineering-loop` governs the task itself, and `mr-solomon-natural-voice` governs everything written. If you cannot state a concrete reason a skill is out of scope, treat it as in scope.

REA must be loaded and declared on every task, but its analysis tools remain out of scope for ordinary source-repository work. Do not require native engines or MCP diagnostics merely to pass this gate.

Verify rather than claim: run `bash scripts/check-skill-gate.sh` from the repository root before review. It fails loudly if any rule file lost the gate or dropped one of the ten skills. Treat a failure as a blocker for the task, not a warning. Regression coverage: `node --test scripts/check-skill-gate.test.mjs`.

### Universal Skills Directory & Installation Reference

Every developer, AI agent, and remote execution environment (Google Cloud Shell VM, GitHub Codespaces, local Termux) must have access to these core skills. If a skill or its underlying MCP engine is absent from the active environment, install and link it using the canonical instructions below:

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
