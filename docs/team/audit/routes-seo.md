# Routes, SEO, and PWA Audit

Owner: DeepSeek V4.1 Flash Free `max` (orchestrator).
Evidence: route scan over `apps/web/app`, `apps/web/public/manifest.json`, and source greps.

## Route table

All 39 routes in `apps/web/app`. "Public" means no auth gate found in the page or its layout; "app" means it lives behind login. Metadata means the page exports `metadata` or `generateMetadata` directly.

| Route | Type | Metadata | Notes |
|---|---|---|---|
| `/` | public, client | yes | Home. Major client-side tree, `useIsPwa` swap after mount. |
| `/book` | app | no | Booking flow |
| `/brainworker/availability` | app, client | no | Worker availability editor |
| `/brainworker/bookings` | app, client | no | Worker bookings list |
| `/brainworker/bookings/[bookingId]` | app, client | no | 0 `notFound` calls; renders empty shell on bad ids |
| `/brainworker/dashboard` | app, client | no | Worker dashboard |
| `/brainworker/leads` | app, client | no | Worker leads |
| `/brainworker/onboarding` | app, client | no | Worker onboarding |
| `/brainworker/profile` | app, client | no | Worker profile |
| `/brainworker/register` | app, client | no | Worker registration |
| `/brainworker/services` | app, client | no | Worker services catalog |
| `/brainworker/verification-status` | app, client | no | Verification flow |
| `/brainworker/wallet` | app, client | no | Worker wallet |
| `/brainworkers/[brainworkerId]` | public, server | no | 112 lines, `generateStaticParams: true`, one `notFound` call |
| `/completion/[bookingId]` | app, client | no | Booking completion page |
| `/dashboard` | app | no | Main dashboard |
| `/disputes/[bookingId]` | app, server | no | Dispute page, 0 `notFound` calls |
| `/enterprise` | public | no | Enterprise landing page, 8 hex values |
| `/forgot-password` | app | no | Auth flow |
| `/guarantee` | public | no | Guarantee page |
| `/job/[referenceCode]/matches` | public, server | yes | The only route with page metadata |
| `/jobs` | public | no | Service jobs listing |
| `/login` | public | no | Auth |
| `/messages` | app, client | no | Inbox |
| `/messages/[jobId]` | app, client | no | `hasParams: true` in source |
| `/notifications` | app | no | Notification centre |
| `/offline` | app, client | no | Offline fallback page |
| `/onsite/[bookingId]` | app, client | no | 408 lines, `hasParams: true` |
| `/post-job` | public | no | Post a job |
| `/privacy` | public | no | Privacy policy |
| `/profile` | app | no | User profile |
| `/receipt/[bookingId]` | app, client | no | Receipt page, 15 `font-mono` uses |
| `/register` | public | no | Signup |
| `/reset-password` | public | no | Password reset |
| `/scheduling/[bookingId]` | app, client | no | Scheduling page |
| `/services` | public, client | no | Service listing page, 684 lines |
| `/services/[serviceId]` | public, server | no | Service detail, `generateStaticParams: true`, one `notFound` call |
| `/terms` | public | no | Terms of service |
| `/verify` | public | no | Verification |

## Findings

### BBJ-AUD-130: 28 of 39 routes have no metadata

P1, SEO, sharing.

Evidence: the route table above shows metadata on `/` and `/job/[referenceCode]/matches` only. Every other public page inherits the root title from `apps/web/app/layout.tsx:11`, so search results and link previews claim to be "BukieBrainJobs | Find trusted local BrainWorkers" on service, job, dashboard, privacy, and guarantee pages alike.

Fix: add per-route metadata. Proposals are in this file.

Proposed metadata (Mr Solomon voice, no em dashes, no filler):

- `/book`: title "Book a BrainWorker service", description "Request a service and get quotes from vetted local professionals on BukieBrainJobs."
- `/jobs`: title "Find jobs and service opportunities", description "Browse service opportunities by category and location on BukieBrainJobs."
- `/services`: title "Find trusted service providers", description "Browse service categories and get quotes from local providers on BukieBrainJobs."
- `/services/[serviceId]`: title "<Service> service", description "Get quotes and bookings for <Service> providers on BukieBrainJobs." (Fill `<Service>` from the route.)
- `/enterprise`: title "BukieBrainJobs for enterprises", description "Workforce, vendor, and management solutions for growing businesses on BukieBrainJobs."
- `/guarantee`: title "Service guarantee", description "The BukieBrainJobs guarantee of verified services and bookings."
- `/privacy`: title "Privacy policy", description "How BukieBrainJobs collects, uses, and protects your personal information."
- `/terms`: title "Terms of service", description "Terms and conditions that apply to BukieBrainJobs users."
- `/post-job`: title "Post a service opportunity", description "Post a service opportunity and match it with verified local providers on BukieBrainJobs."
- `/login` and `/register`: title "<Page> sign in", description "Sign in or create an account on BukieBrainJobs."
- `/brainworker/*` routes: title "Brainworker <Area>", description "Manage your service, availability, and bookings on BukieBrainJobs."
- `/brainworkers/[brainworkerId]`: title "<Name> profile", description "Review the services and reviews of a verified Brainworker."

### BBJ-AUD-131: dynamic routes do not call `notFound` on bad ids

P1, UX.

Evidence: the route table lists `notFound` calls for only `/brainworkers/[brainworkerId]` and `/services/[serviceId]`. The other 8 dynamic routes render with `notFound: 0` and `generateStaticParams: false`, so an unknown id shows an empty or blank shell.

Fix: call `notFound()` at the top of each dynamic page when params do not resolve. Where static generation is intended, add `generateStaticParams`.

### BBJ-AUD-132: no sitemap and no robots file

P1, discoverability.

Evidence: `Get-ChildItem apps/web/app -Recurse -Filter "*sitemap*"` and `-Filter "*robots*"` return nothing.

Fix: create `apps/web/app/sitemap.ts` with the public routes only: `/`, `/jobs`, `/services`, `/book`, `/enterprise`, `/guarantee`, `/privacy`, `/terms`, `/post-job`, `/login`, `/register`. Exclude auth pages, brainworker pages, dispatch, and any page that should not be indexed. Create `apps/web/app/robots.ts` allowing the same set and blocking everything else. Both read from `metadataBase` in `layout.tsx` for the host.

### BBJ-AUD-133: manifest covers the essentials but lacks `shortcuts` and theme contrast check

P2, PWA.

Evidence: `apps/web/public/manifest.json` exists with `name`, `short_name`, `description`, `start_url`, `display: standalone`, `background_color: #0B0E13`, `theme_color: #07090D`, 192/512 PNG icons, and maskable icons. The maskable icons exist. Gaps: no `shortcuts` array, no `orientation`, and the theme colours are hard-coded instead of using the App Dir theme. Also: the `--dir` and `--lang` fields are missing.

Fix: add `shortcuts` for the main public entry points, add `--lang: "en"`, and confirm `theme_color` matches `--bg` in light mode. Not launch-blocking.

### BBJ-AUD-134: PWA registration is not verified

P2, PWA.

Evidence: `next.config.mjs` enables Serwist with `swSrc: app/sw.ts`, `swDest: public/sw.js`. Need to read `app/sw.ts` and `app/offline/page.tsx` to confirm the registration script runs, the precache is under 1MB, and the offline route exists. Also confirm the root layout registers the service worker.

Fix: read and fix if needed. This is the launch-readiness bar for the PWA claim.

## Unverified

- The actual sitemap coverage depends on how dynamic ids are generated. Need a build and `npm run start` pass to confirm.
