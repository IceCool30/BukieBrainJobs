# Decision Log

**Document ID:** GOV-004
**Version:** 1.5
**Status:** Approved foundation

This file is the index for material product, design and engineering decisions. Detailed decisions may later be split into individual ADR files under `docs/21-decision-log/`.

## Decision format

Every material decision should record:

- Decision ID
- Date
- Status
- Context
- Decision
- Alternatives considered
- Consequences
- Affected areas
- Source references

## Current locked decisions

### GOV-001: Repository is the durable engineering source

**Status:** Approved

The GitHub repository will contain the durable project guidance required for humans and agents to understand and build BukieBrainJobs safely.

### GOV-002: Design authority

**Status:** Superseded for web/PWA visual authority by DS-013; retained for provenance

Original decision: `DESIGN.md` was the visual source of truth. Approved design-system artifacts formalized and extended it without silently contradicting it. DS-013 replaces this visual authority for web/PWA only.

### GOV-003: Product-to-engineering separation

**Status:** Superseded / Updated

Product defines requirements and technical specifications. Engineering interprets approved product specifications and DESIGN.md for UI design and implementation.

### GOV-004: Documentation before application code

**Status:** Approved

The repository foundation is being established before application code is committed. Application implementation should only begin after the relevant specifications and engineering requirements are available.

### GOV-005: Shared contracts

**Status:** Approved

Shared API contracts, database shapes, validation rules and reusable business logic must be defined once in the shared package layer where the approved architecture requires them.

### DS-011: Semantic design tokens

**Status:** Approved semantic architecture; original web/PWA palette superseded by DS-013

Original decision: the platform uses a semantic token architecture shared across web and mobile. Deep Navy was the primary brand/action system and Emerald was strategic emphasis/success. The legacy green-primary technical example must not override `DESIGN.md`. DS-013 supersedes the web/PWA visual token values while preserving compatible semantic and accessibility principles.

### WEB-001: Homepage baseline

**Status:** Approved

The public homepage is customer-first, supports three marketplace entry paths, supports guest discovery, and uses controlled activation across 36 Nigerian state capitals plus Abuja as the initial geographic architecture.

### PLAT-001: Full product parity across website, PWA, and native

**Date:** 2026-08-22
**Status:** Approved (shell detection refined by PLAT-002)

**Context:** Users must be free to choose desktop website, installed PWA, or native Android/iOS without losing core marketplace capability.

**Decision:**

1. Website, PWA, and native each deliver the full product for core customer and BrainWorker journeys.
2. Platform tools may improve delivery of the same feature (for example native push), but must not remove the feature from other surfaces.
3. Desktop website remains a first-class full product.

**Alternatives considered:**

- Web-only customer path with native reserved for BrainWorkers
- PWA as a reduced mobile shell

**Consequences:**

- Shared contracts and business logic stay in packages
- UI chrome may differ by surface
- Feature specs for core journeys must plan for all three surfaces

**Affected areas:** README, product foundation, operating charter, live experience standard, technical baseline, `apps/web`, `apps/mobile`

### PLAT-002: Homepage mobile shell and no bottom nav

**Date:** 2026-08-22
**Status:** Approved
**Supersedes:** PLAT-001 detection clause that treated viewport as never-PWA

**Context:** Product wants the compact mobile shell for phone browsers and for installed PWAs, while desktop keeps the full marketing homepage. The live experience standard forbids a bottom navigation bar on the homepage.

**Decision:**

1. Homepage uses the mobile shell when viewport is mobile width (below 768px) or when the session is installed/standalone (including iOS `navigator.standalone`).
2. Desktop width keeps the full website homepage layout.
3. The homepage never mounts a bottom navigation bar.
4. Core journeys remain available on all surfaces; this decision only controls homepage chrome and layout choice.

**Alternatives considered:**

- Standalone-only shell (rejected; phone browser would stay on marketing layout)
- Bottom nav on mobile homepage (rejected; conflicts with live experience standard)

**Consequences:**

- `useIsPwa` combines mobile viewport and standalone signals
- `BottomNav` is not used on `/`
- README and product foundation document the shell rule

**Affected areas:** `apps/web/hooks/useIsPwa.ts`, `apps/web/app/page.tsx`, README, product foundation, live experience standard

### WEB-002: Enterprise / For Business is post-launch

**Date:** 2026-08-22
**Status:** Approved

**Context:** The public `/enterprise` page previously described live-sounding enterprise capabilities (SLAs, account management, consolidated billing, API integration). The product is not ready to commit to that scope for the first public launch.

**Decision:**

1. Keep the `/enterprise` route and homepage navigation label so the direction remains visible.
2. Replace sales-style enterprise content with a Coming Soon page.
3. Enterprise / Corporate Portal is not part of the first public launch.
4. First launch focus remains the consumer marketplace: discovery, booking, and trust.
5. Do not present enterprise operational features as available until a later approved milestone.

**Alternatives considered:**

- Keep the full enterprise sales page (rejected; over-promises)
- Remove the nav link and route (rejected; loses future-signal)

**Consequences:**

- `/enterprise` is informational only until Corporate Portal work is approved
- Roadmap Milestone 7 remains the planning home for corporate capabilities
- Public website copy must not imply live enterprise account operations

**Affected areas:** `apps/web/app/enterprise/page.tsx`, roadmap, product foundation, homepage navigation

### WEB-003: Current approved live experience governs WEB-001 completion

**Date:** 2026-08-26
**Status:** Approved
**Supersedes:** Conflicting public behavior in WEB-001 and WEB-002 only where it contradicts the current approved live experience.

**Context:** The WEB-001 completion gate reconciled older planning documents with the current approved BukieBrainJobs customer experience. Earlier records contained public launch-state, controlled-activation, and trust-content assumptions that no longer match the approved product direction.

**Decision:**

1. The current approved live experience, then the latest explicit product direction, governs the WEB-001 completion gate.
2. Do not restore public BukiePassport, unsupported verification, Escrow, payment, guarantee, dispute, or fabricated testimonial claims from historical material.
3. Treat Lagos, Abuja, Port Harcourt, Ibadan, Enugu, Kano, and Benin City as the active locations shown in the current experience. Do not restore a public Notify Me flow or the former 36-capitals-plus-Abuja activation model.
4. Keep `/enterprise` as the current launch-ready recurring-work page. The WEB-002 Coming Soon state is superseded for this route.
5. Keep public journeys launch-ready and customer-facing. Internal mock implementation details must not appear as customer readiness notices.
6. Deterministic mock data and client-only interaction states remain permitted for WEB-001. This decision does not authorize backend, payment, verification, or identity-document implementation.

**Alternatives considered:**

- Restore older requirements verbatim during completion review, rejected because it would contradict the approved customer experience.
- Remove the enterprise route, rejected because the approved live experience retains it as a business-service entry point.

**Consequences:**

- Historical specifications remain useful only where they do not conflict with this decision and the live experience standard.
- Completion review prioritizes usable discovery, booking preparation, BrainWorker profiles, client validation, accessibility, and deterministic recovery states.
- Older public trust or launch-state copy must not silently re-enter the product.

**Affected areas:** `apps/web`, homepage and supporting public routes, live experience standard, future WEB-001 audit work, historical WEB-001 and WEB-002 references.

**Source references:** Explicit user-approved WEB-001 completion direction, `docs/02-design-system/LIVE-EXPERIENCE-STANDARD.md`, and the current approved web experience.

### WEB-004: Public service detail between discovery and booking preparation

**Date:** 2026-08-26
**Status:** Approved implementation contract

**Context:** The current public discovery flow moves from homepage search or `/services` category discovery directly to booking preparation. The services directory labels its action `Review details`, but no dedicated service-detail route exists. The active public-website roadmap identifies service details as remaining scope, and the current homepage mock boundary already provides factual service data.

**Decision:**

1. Add a deterministic public route at `/services/[serviceId]` for existing public service categories.
2. Use only the current public `SERVICE_CATEGORIES` and active `NIGERIAN_LOCATIONS` mock data to present a concise service review.
3. Keep the page a guest-accessible information and booking-preparation step. It may link to the existing booking route with the selected service and starting price.
4. Do not add backend, authentication, payment, Escrow, verification, profile, availability, testimonial, review, matching, location-activation, or corporate behavior.
5. Follow the live approved experience and WEB-003. Do not restore historical public trust claims or activation flows.

**Consequences:**

- `Review details` actions must route to the service-detail page rather than directly to booking preparation.
- Existing discovery and booking code remains the source for entry and exit behavior.
- A focused mock-data lookup helper and tests are required to keep invalid routes deterministic.

**Affected areas:** `apps/web/app/services`, `apps/web/lib/mock/homepage-data.ts`, `docs/04-public-website/WEB-004-SERVICE-DETAIL.md`, and public service discovery.

### WEB-005: Public BrainWorker profile

**Date:** 2026-08-27
**Status:** Approved implementation contract

**Context:** The public homepage already presents four featured BrainWorker records, but the existing profile entry point is a modal that exposes trust and performance fields and does not provide a durable route or safe booking context.

**Decision:**

1. Add the guest-accessible route `/brainworkers/[brainworkerId]` for exactly `bw-1`, `bw-2`, `bw-3`, and `bw-4`.
2. Define and consume a separate `PublicBrainWorker` projection containing only id, name, title, category, location, starting rate, portrait, and listed skills.
3. Accept only exact canonical `serviceId` values from `SERVICE_CATEGORIES` and active city values from `NIGERIAN_LOCATIONS`. Ignore arbitrary incoming `service` display strings.
4. Require explicit service and city selection before the booking handoff. Do not infer the selected service from the BrainWorker category.
5. Return to canonical Services context when both values are valid. Otherwise return to `/#workers`.
6. Delete the former profile modal after confirming that no active import, render, state, or callback path remains.
7. Keep the implementation frontend-only and deterministic. Do not add a directory, backend, authentication, payments, Escrow, verification, availability, matching, messaging, or native-app work.
8. Apply PLAT-002 for homepage shell behavior below 768px and in standalone mode. The homepage has no bottom navigation.

**Alternatives considered:**

- Keep the modal as the public profile journey, rejected because it exposes prohibited fields and has no durable route.
- Auto-select a service from the BrainWorker category, rejected because the customer must explicitly choose the service.
- Build a full BrainWorker directory, deferred because v1 inventory is limited to the existing four featured records.

**Consequences:**

- Featured homepage cards now route to a shared public profile page.
- The profile page can safely prepare a canonical booking handoff without exposing richer mock-record fields.
- Remote CI, preview, and browser evidence remain required before merge approval.

**Affected areas:** `apps/web`, public website documentation, live experience wording, and the public artifact matrix.

**Source references:** `docs/04-public-website/WEB-005-PUBLIC-BRAINWORKER-PROFILE.md`, `docs/04-public-website/WEB-005-PHASE-1-AUDIT.md`, `docs/04-public-website/WEB-004-SERVICE-DETAIL.md`, and `PLAT-002`.

### WEB-006: Public services discovery and query synchronization baseline

**Date:** 2026-09-05
**Status:** Approved Product & UX Specification (Ready for Design)

**Context:** The `/services` route previously existed as an initial client-side prototype. It lacked URL query parameter synchronization, active-city validation, resilient handling of invalid query parameters, and bidirectional return context with `/services/[serviceId]`. Additionally, WEB-005 established an explicit return URL contract (`/services?category=<id>&q=<title>&city=<city>`) that `/services` must reliably support.

**Decision:**

1. Formalize `/services` as the canonical public Services Discovery catalog for Milestone 2, scoped strictly to the 8 canonical categories in `SERVICE_CATEGORIES`.
2. Enforce bidirectional URL query parameter synchronization for `q`, `category`, and `city`, debouncing search inputs and updating browser URL state cleanly without disruptive reloads.
3. Validate incoming `city` parameters strictly against the 7 active cities in `NIGERIAN_LOCATIONS` (`status: 'active'`). Inactive or unknown cities fallback gracefully to nationwide scope with an informational notice rather than throwing an error or redirecting.
4. Maintain a strict architectural boundary: `/services` is purely for service category exploration and job scoping. BrainWorker matching, ranking, and availability scheduling remain deferred to post-booking milestones.
5. Standardize directory-to-service-detail return context so customer filter states are preserved across navigation between `/services` and `/services/[serviceId]`.
6. Consume exclusively the public mock boundaries in `apps/web/lib/mock/homepage-data.ts`. No backend APIs, database models, auth, payments, or Escrow logic are permitted.

**Alternatives considered:**

- Full BrainWorker directory with worker search on `/services` (rejected; out of scope for Milestone 2 and breaches the public data boundary).
- Silent redirect on invalid city or category query parameters (rejected; confusing to users and degrades deep-link reliability).
- Pure client-side state without URL synchronization (rejected; prevents shareable search links and breaks back-navigation from service details).

**Consequences:**

- UI design and component implementation can proceed on a dedicated `feature/web-006-services-discovery` branch once authorized.
- Clear contract established for search, category filtering, city selection, empty states, and detail navigation.
- Preserves full compatibility with incoming links from `WEB-001` homepage and `WEB-005` BrainWorker profiles.

**Affected areas:** `apps/web/app/services`, `docs/04-public-website/WEB-006-SERVICES-DISCOVERY.md`, public website navigation.

**Source references:** `docs/04-public-website/WEB-006-SERVICES-DISCOVERY.md`, `docs/04-public-website/WEB-004-SERVICE-DETAIL.md`, `docs/04-public-website/WEB-005-PUBLIC-BRAINWORKER-PROFILE.md`, `PLAT-002`, and `DESIGN.md`.

MOB-ACT-001: delegated PM scope approval on 31 Oct 2026; implementation not started; acceptance not accepted; Phase 4.2.2 IN PROGRESS. Reference: docs/specs/MOB-ACT-001-native-customer-activity-hub.md

## Adding a decision

Do not edit a historical decision to hide a change. If a decision changes, create a new decision, link the superseded decision and explain the reason.

---

## FOUNDATION-002 Baseline Upgrade Decisions (2026-08-10)

### FOUND-001: Node 20 LTS superseded by Node 22 LTS

**Date:** 2026-08-10
**Status:** Approved

Node 20 LTS reached end-of-life in April 2026. Node 22 LTS is the current long-term support release. All CI, deployment, and local tooling declarations updated to Node 22. `.nvmrc` pinned to `22`.

### FOUND-002: Next.js 14 upgraded to Next.js 15

**Date:** 2026-08-10
**Status:** Approved

Next.js 15 (15.5.21) is the current stable release with security patches covering CVEs present in 14.2.5 (GHSA-gp8f-8m3g-qvj9). Next.js 15 brings async Request APIs, React 19 compatibility, and Turbopack stability. Phase 1 mock-only app has minimal App Router surface area so migration impact is low.

### FOUND-003: React 18 upgraded to React 19 (web only)

**Date:** 2026-08-10
**Status:** Approved

React 19 is required by Next.js 15. Mobile app remains on React 18.3.1 per Expo SDK 52 compatibility constraints.

### FOUND-004: NextAuth v5 beta replaced with NextAuth v4 stable

**Date:** 2026-08-10
**Status:** Approved

`next-auth@5.0.0-beta.25` violates the no-prerelease policy. NextAuth v5 has no stable release as of 2026-08-10. Downgraded to `next-auth@4.24.15` (latest stable). Authentication implementation is Phase 2 scope; no Phase 1 functionality is affected.

### FOUND-005: Tailwind CSS v3 upgraded to Tailwind CSS v4 (CSS-first)

**Date:** 2026-08-10
**Status:** Approved

Tailwind v4 uses a CSS-first configuration model. `tailwind.config.ts` is simplified to content paths only. Design tokens migrated to CSS `@theme` block in `globals.css`. PostCSS plugin updated from `tailwindcss` to `@tailwindcss/postcss`. Autoprefixer removed (bundled in v4).

### FOUND-006: Prisma v5 upgraded to Prisma v6

**Date:** 2026-08-10
**Status:** Approved

Prisma 6.x (6.17.0) is the current stable major with performance improvements and API stability. No schema changes required for v5-to-v6 migration. Prisma v7 introduces Driver Adapters as required (breaking change); deferred until Phase 2 backend work begins.

### FOUND-007: Zustand v4 unified to v5 across all workspaces

**Date:** 2026-08-10
**Status:** Approved

`apps/web` was on Zustand v4 while `packages/store` and `apps/mobile` were on v5. This split created a risk of dual-instance Zustand in the web bundle. Unified to `zustand@5.0.14` across all workspaces.

### FOUND-008: Socket server package.json created

**Date:** 2026-08-10
**Status:** Approved

`services/socket-server` had source code but no `package.json`. This was a critical infrastructure gap preventing Turborepo from building or type-checking the socket server. Created `package.json` with socket.io, @socket.io/redis-adapter, ioredis, and typescript dev tools.

### FOUND-009: ESLint configuration created for apps/web

**Date:** 2026-08-10
**Status:** Approved

`apps/web` had no `.eslintrc.json` despite `pnpm turbo lint` being defined in CI. Created with `next/core-web-vitals` and `next/typescript` rulesets.

### FOUND-010: Standardize project baseline on Node 24 LTS

**Date:** 2026-08-10
**Status:** Approved

Project runtime baseline standardized on Node.js 24 LTS to align local, CI, deployment, and Vercel environments. All `.nvmrc`, `package.json` engines, and GitHub Actions workflows updated to Node 24.

---

## Design authority update (2026-10-29)

### DS-013: Outlier web/PWA visual system with THEME-001 preserved

**Date:** 2026-10-29
**Status:** Approved
**Supersedes:** GOV-002 and DS-011 only where they define conflicting web/PWA visual tokens or styling. THEME-001 and approved product specifications remain in force.

**Context:** The owner approved extending the Outlier landing-page direction across the website and PWA. The previous Trades design skill and the original DS v1.0 visual examples prescribe conflicting palette, typography, component, radius, and dark-only rules. The THEME-001 light/dark engine is separately approved and must remain intact.

**Decision:**

1. `.agents/skills/bukiebrainjobs-outlier-design-system/SKILL.md` is the sole current visual-system authority for website and PWA screens. `apps/web/app/globals.css` is the implementation source for token values.
2. Use the theme-aware Outlier coral `#F7803C`, hover `#FF8D4D`, and dim surface `rgba(247, 128, 60, 0.12)`. Preserve theme-specific semantic values, including deeper light-theme text color and green success/verification status.
3. Preserve THEME-001: dark is the first-visit default, light is an explicit choice, the web preference key is `bbj_theme_mode`, and existing toggle placements remain unchanged. Do not add a theme toggle to every route.
4. Keep the desktop header's theme-aware navy/near-black strip and fixed light navigation text. Keep fixed light text over photography only in the existing photo-led pattern and retain its contrast overlay.
5. Preserve compact operational geometry, including 4px compact controls and 8px standard cards. Use Outlier pill CTAs and marketing radii only in their established marketing patterns.
6. The general experience standard continues to govern task hierarchy, accessibility, responsive behavior, motion, content density, and quality checks. Feature specifications continue to govern product behavior, content, states, and acceptance criteria.
7. Retain `DESIGN.md`, the old DS v1.0 artifacts, the Trades skill, static HTML, screenshots, and earlier screen-spec examples as historical material. Do not use their conflicting visual prescriptions for current web/PWA work.
8. The shared coral-token effect on native code was separately approved. This decision does not authorize native screen restyling; that remains deferred to a separate scope and review.

**Consequences:** The mandatory skill gate requires the Outlier skill instead of the Trades skill. Historical sources remain available for provenance but must carry clear supersession notices. Future web/PWA changes use the current design skill and THEME-001 together.

**Affected areas:** `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.clinerules`, the skill gate, design-system documentation, affected feature and screen specifications, `apps/web`, `packages/ui` shared accent token, and future web/PWA reviews.

**Source references:** `.agents/skills/bukiebrainjobs-outlier-design-system/SKILL.md`, `apps/web/app/globals.css`, `docs/specs/THEME-001-light-dark-toggle.md`, `docs/00-governance/SOURCE-OF-TRUTH.md`, and `docs/00-governance/LEGACY-SOURCE-BOUNDARY.md`.

---

## Toolchain and surface update (2026-11-24)

### FOUND-011: npm workspaces replace pnpm and Turborepo, and the native application is deferred

**Date:** 2026-11-24
**Status:** Approved

**Context:** Commit `5494c28` removed the native application and replaced the pnpm and Turborepo toolchain with plain npm workspaces. It left the CI workflows on pnpm, left both stale lockfiles in place, and left the governing documents describing Turborepo, pnpm, and a live `apps/mobile`. CI failed on every run and the repository contradicted its own baseline.

**Decision:**

1. npm workspaces at the repository root are the package manager and the only install path. `package-lock.json` is the single lockfile. `packageManager` is pinned to `npm@11.16.0` and `engines.node` to `>=24.0.0`, matching `.nvmrc`.
2. Root npm scripts own build, test, lint, type-check, database, and loop status commands. Turborepo is not used and `turbo` is not a dependency.
3. `services/socket-server` returns to the npm workspace list so it is installed and type-checked with everything else.
4. CI and Deploy workflows use `npm ci` and npm scripts. pnpm setup actions and Turborepo filters are gone.
5. `apps/mobile`, the Capacitor configuration, and mobile-only docs and media stay removed. The native application is deferred to a future build, and the shared packages remain reusable for it.
6. `next` moves to `15.5.29` with npm `overrides` for `deepmerge-ts`, `effect`, and `postcss`, clearing every open advisory.
7. Historical records stay as written. `docs/check-log.md`, completed records in `docs/scope.md`, `CHANGELOG.md`, and the original source capture in `TECH-SPEC-02` keep the commands that were actually run at the time. `docs/19-deployment-operations/REMOTE-EXECUTION-GUIDE.md` is a live guide and was updated.

**Consequences:** The repository installs, type-checks, and builds with npm only. Agents reading `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, or `.clinerules` see npm commands that exist. The native surface has no code in this repository, and the documentation says so.

**Affected areas:** `package.json`, `package-lock.json`, `.nvmrc`, `apps/web`, `services/socket-server`, `.github/workflows/`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.clinerules`, `README.md`, `docs/00-governance/TECHNICAL-BASELINE.md`, `docs/00-governance/REPOSITORY-STRUCTURE.md`, `docs/03-architecture/reference/TECH-SPEC-01-ARCHITECTURE-AND-TOOLCHAIN.md`, `docs/03-architecture/ARCH-003-GOOGLE-COLAB-COMPUTE-PIPELINE.md`, `docs/19-deployment-operations/REMOTE-EXECUTION-GUIDE.md`, and `docs/specs/00-engineering-loop.md`.

**Source references:** `.nvmrc`, `package.json`, `.github/workflows/ci.yml`, `.github/workflows/deploy-web.yml`, and `docs/19-deployment-operations/REMOTE-EXECUTION-GUIDE.md`.

---

## Launch hardening audit (2026-12-16)

### AUDIT-001: `semver` is pinned at 7.8.6 and production dependency audit runs in CI

**Date:** 2026-12-16
**Status:** Approved

**Context:** The launch hardening audit slice closed out the workflow modernization and dependency hygiene work. `semver` 7.0.0 to 7.8.5 carries advisory GHSA-rfgr-cjwv-66j6 (Regular Expression Denial of Service in range parsing, moderate). The service worker build plugin `@serwist/next` pins `semver` at exactly `7.8.5`, and the patched version is not carried by any released `@serwist/next`, including 9.6.0. The npm binary installed on the working machine (11.16.0) does not apply `overrides` from `package.json` at all. That was proven by setting `overrides.semver` to the nonexistent `9.9.9`, which returned "up to date" and installed `semver` 7.8.5 anyway. Root-level and workspace-level override entries were both tested and neither was recorded in the lockfile.

**Decision:**

1. Pin `semver` at `7.8.6` as a root `devDependencies` version anchor, and record `node_modules/semver` at 7.8.6 in `package-lock.json` with the registry integrity hash. `npm audit` now reports 0 vulnerabilities. This matches how the repository already anchors `react` and `@types/react` at the root.
2. Do not leave a `semver` override entry in `package.json`. This npm build ignores it, and a dead override would mislead the next maintainer.
3. Add a `npm audit --omit=dev` step to the CI pipeline so a production dependency regression fails the build instead of passing silently.

**Alternatives considered:** nested `overrides` under `@serwist/next` at the root and under `apps/web` (both proven inert here); upgrading `@serwist/next` to 9.6.0 (still pins `semver 7.8.5` exactly); removing `@serwist/next` (it is imported by `apps/web/next.config.mjs` and `apps/web/app/sw.ts`, so the build needs it); patching the package on disk (not reproducible from the repository).

**Consequences:** The production dependency tree is clean, and the hoisted `semver` is the patched version. If a future re-resolution re-nests `semver 7.8.5` under `@serwist/next`, the production audit gate stays clean, and the full audit would surface the build-time copy again. The reasoning and the evidence are recorded in `docs/team/runs/launch-hardening-audit/report.md` and `docs/team/issues.md`.

**Affected areas:** `package.json`, `package-lock.json`, `.github/workflows/ci.yml`, and this log.

**Source references:** `npm audit`, `npm ls semver --all`, `package-lock.json`, and `docs/team/runs/launch-hardening-audit/report.md`.
