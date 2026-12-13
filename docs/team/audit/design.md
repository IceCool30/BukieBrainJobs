# Design Consistency Audit

Owner: DeepSeek V4.1 Flash Free `max` (orchestrator).
Evidence: `node "C:\Users\john.bisong\AppData\Local\Temp\opencode\audit.mjs" "c:\Users\john.bisong\Bukie Workspace\bukiebrainjobs"` plus manual reads of `apps/web/app/globals.css`.

## Brand palette in use (from the Outlier tokens, `apps/web/app/globals.css`)

| Name | Token | Dark | Light |
|---|---|---|---|
| Brand navy | `--brand-navy` / `--text-main` (lines 161, 171, 202) | `#001A41` | `#001A41` |
| Accent | `--amber` (lines 165, 206) | `#F7803C` | `#C2410C` |
| Background | `--bg` (lines 154, 193) | `#0B0E13` | `#F7F9FC` |
| Card | `--card-bg` (lines 155, 196) | `#13171E` | `#FFFFFF` |
| Muted text | `--text-muted` (lines 162, 203) | `#8897AB` | `#53647A` |
| Rule | `--rule` (lines 160, 201) | `#2D3748` | `#E2E8F0` |
| Brand green | `--brand-green` (lines 168, 210) | `#2FE896` | `#296A4B` |

The accent is theme-dependent. Most components use the dark accent as a stable fill.

## Findings

### BBJ-AUD-160: hex colours bypass the tokens

P1, design consistency.

Evidence: 381 hex matches outside `globals.css`. Top 15 files:

| File | Matches |
|---|---|
| `components/HowItWorks.tsx` | 39 |
| `lib/theme/trades-tokens.test.ts` | 32 |
| `components/HeroSection.tsx` | 19 |
| `components/dashboard/DashboardScreen.tsx` | 18 |
| `components/PwaHome.tsx` | 17 |
| `components/auth/AuthScreen.tsx` | 12 |
| `components/BottomCTA.tsx` | 12 |
| `components/post-job/PostJobScreen.tsx` | 12 |
| `components/PartnerBar.tsx` | 11 |
| `components/FeaturedBrainWorkers.tsx` | 9 |
| `components/matching/MatchStates.tsx` | 8 |
| `app/enterprise/page.tsx` | 8 |
| `components/Navbar.tsx` | 7 |
| `components/PopularServices.tsx` | 7 |
| `components/ServiceTaskIcon.tsx` | 7 |

Migration order (user-facing first): `HowItWorks.tsx`, `HeroSection.tsx`, `PwaHome.tsx`, `BottomCTA.tsx`, `PopularServices.tsx`, `Enterprise page`.

### BBJ-AUD-161: typography has more than three body sizes

P1, typography.

Evidence: `apps/web/app/globals.css:88 to 118` defines display, headline, title, body, and label scales already (48px display, 30px headline, 20px title, 18px body, 14px and 12px labels).

Proposed body discipline (uses existing tokens):

| Role | Size | Token |
|---|---|---|
| Body prose | 18px / 24px line | `--text-body-lg` |
| Body default | 16px / 24px | `--text-body-md` |
| Label | 14px / 20px, tracked | `--text-label-md` |
| Caption | 12px / 16px | `--text-label-sm` |

Kill the anything between 12px and 14px in body copy and flatten buttons to the label scale.

### BBJ-AUD-162: clutter the new skill calls decorative

P2, copy, typography, decoration.

Evidence and fixes:

- `components/PartnerBar.tsx` — a passive credibility strip at the top of the home page. Either make it a real product feature or remove it.
- `components/HowItWorks.tsx` — 39 hex values, 4 matches of something. Check for the 3-step numbering pattern it may use.
- `components/BottomCTA.tsx` — 3 CTA buttons in a row (Q1, Q2, Q3 pattern). Keep one primary, demote the rest to links.
- `components/HeroSection.tsx` — 19 hex matches, check for the spec strip or extra type below the hero.
- `components/auth/AuthScreen.tsx` — 12 matches, three stacked form sections may read as "boxes".

### BBJ-AUD-163: motion breaks the rules the skill sets

P2, motion.

Evidence: 146 matches for `transition-all`, `transition-all` in `BottomCTA.tsx:49` and `:56`, `ease-in` in `AvailabilityEditor.tsx:293 to 374` and `ServiceCatalogEditor.tsx:489 to 497`. `prefers-reduced-motion` is only referenced in test files (`BookingsUI.test.tsx`, `LeadsInboxView.test.tsx`, `NotificationStates.test.tsx`).

Fix:
- Replace `transition-all` with named-property transitions.
- Replace `ease-in` with the Outlier easing system (`--ease-ui-out`, `apps/web/app/globals.css:147 to 149`).
- Add `@media (prefers-reduced-motion: reduce)` to the 2 scroll animations in the home tree.

### BBJ-AUD-164: section composition is templated

P2, composition.

Evidence: The home sections each have a 40 to 120 line component; `HeroSection.tsx` is 626 lines. The sections all lead with `<h1>` or `<h2>`, good. The issue is pacing: five stacked card grids. Fix by switching to asymmetric splits or a wide typographic stage, as the skill suggests.

## Unverified

- Screenshot review needs a live run. The visual wins and losses listed in `docs/team/audit/design.md` are from code reading, not screenshots.
