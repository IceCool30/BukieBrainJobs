# Verify Fonts Run Report

Owner: build and verification worker.
Date: 2026-11-24.
Scope: Slice 1 type check (report only), Slice 2 sitemap and robots, Slice 3 dynamic route notFound.

## Slice status

- Slice 1 (type check): needs review. `gexec` is not available in this environment, so the command to run is reported instead. See Slice 1 below.
- Slice 2 (sitemap + robots): done. Both files written.
- Slice 3 (dynamic notFound): done. Eight routes edited, listed below.

## Slice 1 - type check (gexec "npm run type-check")

Verification run: none completed here. `gexec` is not installed in this environment (not on PATH, not in scripts/, not in node_modules/.bin). Per the brief: report the command I would run and keep edits code-review-safe.

Command to run on Google Cloud Shell:

```
gexec "npm run type-check"
```

No first error was observed because the run could not start here. Report it when the run completes.

## Slice 2 - sitemap.ts and robots.ts

`apps/web/app/sitemap.ts` (full file):

```ts
import type { MetadataRoute } from 'next';
import { metadata } from './layout';

const baseUrl = metadata.metadataBase ?? new URL('https://bukie-brain-jobs.vercel.app');

// BBJ-AUD-132: sitemap includes only public marketing routes.
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '/',
    '/jobs',
    '/services',
    '/book',
    '/enterprise',
    '/guarantee',
    '/privacy',
    '/terms',
    '/post-job',
    '/login',
    '/register',
  ];

  return routes.map((route) => ({ url: new URL(route, baseUrl).toString() }));
}
```

`apps/web/app/robots.ts` (full file):

```ts
import type { MetadataRoute } from 'next';
import { metadata } from './layout';

// BBJ-AUD-132: allow the public marketing routes, disallow everything else.
export default function robots(): MetadataRoute.Robots {
  const base = metadata.metadataBase;
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/jobs',
          '/services',
          '/book',
          '/enterprise',
          '/guarantee',
          '/privacy',
          '/terms',
          '/post-job',
          '/login',
          '/register',
        ],
        disallow: [
          '/dashboard',
          '/profile',
          '/notifications',
          '/messages',
          '/onsite',
          '/receipt',
          '/scheduling',
          '/disputes',
          '/completion',
          '/verify',
          '/forgot-password',
          '/reset-password',
          '/offline',
          '/brainworker',
          '/brainworkers',
          '/job',
          '/services/[serviceId]',
        ],
      },
    ],
    ...(base ? { host: base.host } : {}),
  };
}
```

Note: allow and disallow contain prefixes. `/login` and `/register` stay in the allow list; `/services` is allowed while `/services/[serviceId]` is disallowed.

## Slice 3 - dynamic route notFound edits

Routes with `notFound` added. Format: file, exact change.

1. `apps/web/app/disputes/[bookingId]/page.tsx`
   - Import line added: `import { notFound } from 'next/navigation';`
   - After `const bookingId = (resolved?.bookingId || '').trim();` add `if (!bookingId) notFound();`

2. `apps/web/app/brainworker/bookings/[bookingId]/page.tsx`
   - Import extended: `import { useRouter, useParams, notFound } from 'next/navigation';`
   - After `const effectiveBookingId = resolvedBookingId || (routeParams?.bookingId as string) || '';` add:
     ```ts
     if (!effectiveBookingId) {
       notFound();
     }
     ```

3. `apps/web/app/messages/[jobId]/page.tsx`
   - Import extended: `import { useRouter, useParams, notFound } from 'next/navigation';`
   - After the `initialJobId` resolution block add `if (!initialJobId) notFound();`

4. `apps/web/app/onsite/[bookingId]/page.tsx`
   - Import extended: `import { useRouter, notFound } from 'next/navigation';`
   - In the params `.then((resolvedParams) => ...)` block: before `setBookingId(resolvedParams.bookingId)` add:
     ```ts
     if (!resolvedParams?.bookingId) {
       notFound();
       return;
     }
     ```

5. `apps/web/app/receipt/[bookingId]/page.tsx`
   - Import extended: `import { useParams, useRouter, notFound } from 'next/navigation';`
   - After `const bookingId = params?.bookingId as string;` add `if (!bookingId) notFound();`

6. `apps/web/app/scheduling/[bookingId]/page.tsx`
   - Import extended: `import { useRouter, notFound } from 'next/navigation';`
   - In the params `.then((p) => ...)` block: before `setBookingId(p.bookingId)` add:
     ```ts
     if (!p?.bookingId) {
       notFound();
       return;
     }
     ```

7. `apps/web/app/completion/[bookingId]/page.tsx`
   - Import added: `import { notFound } from 'next/navigation';` (file had no navigation import)
   - In the params `.then((resolved) => ...)` block: before `setBookingId(resolved.bookingId)` add:
     ```ts
     if (!resolved?.bookingId) {
       notFound();
       return;
     }
     ```

8. `apps/web/app/job/[referenceCode]/matches/page.tsx`
   - Import added: `import { notFound } from 'next/navigation';`
   - After `const { referenceCode } = await params;` in `MatchResultsPage` add `if (!referenceCode) notFound();`

Not edited: `apps/web/app/brainworkers/[brainworkerId]/page.tsx` and `apps/web/app/services/[serviceId]/page.tsx` already call `notFound()` per the audit (BBJ-AUD-131).

## State checks (all passed)

- `apps/web/app/globals.css` head: clean. `@import "tailwindcss"` at line 5, `@custom-variant dark` at line 9, single `@theme` at line 11. No external font imports; font tokens are the semantic `--font-*` variables only.
- `apps/web/app/layout.tsx`: uses `next/font/local` for the 3 cabinet woff2 files and 6 inter ttf files, sets `--font-display` and `--font-body`.
- `apps/web/fonts/`: all 8 files present (3 cabinet woff2, 6 inter ttf).
- 39 `loading.tsx` files under `apps/web/app`, each imports `components/loading/LoadingShell` with a depth-appropriate relative path (`../components/...` to `../../../../components/...`).
- `apps/web/components/loading/LoadingShell.tsx` exists.

## Security considerations

- `sitemap.ts` and `robots.ts` are static public metadata, no secrets, no user data.
- Slice 3 edits are minimal guards that throw Next.js' `notFound()`; no new data access paths or write operations.
- `robots.ts` disallow list covers auth, dispatch, and brainworker route families per the audit; it was not extended beyond the audit list to stay conservative.

## Accessibility considerations

Not applicable to this run (no UI changes).

## Documentation updated

- New: `apps/web/app/sitemap.ts`
- New: `apps/web/app/robots.ts`
- Updated: `apps/web/app/disputes/[bookingId]/page.tsx`
- Updated: `apps/web/app/brainworker/bookings/[bookingId]/page.tsx`
- Updated: `apps/web/app/messages/[jobId]/page.tsx`
- Updated: `apps/web/app/onsite/[bookingId]/page.tsx`
- Updated: `apps/web/app/receipt/[bookingId]/page.tsx`
- Updated: `apps/web/app/scheduling/[bookingId]/page.tsx`
- Updated: `apps/web/app/completion/[bookingId]/page.tsx`
- Updated: `apps/web/app/job/[referenceCode]/matches/page.tsx`
- This report: `docs/team/runs/verify-fonts/report.md`

`docs/team/state.md` was not modified. No commits or pushes.

## Known limitations

- Slice 1 type check not run: `gexec` is unavailable in this environment. Run `gexec "npm run type-check"` on Google Cloud Shell when tooling is available.
- Local heavy-command runs are prohibited on this machine per AGENTS.md, so no local `npm run type-check` or `npm test` was run.
- Slice 3 edits were reviewed but not type-checked here. All added guards use patterns already present in the codebase (`services/[serviceId]` and `brainworkers/[brainworkerId]` use the same `notFound()` pattern).
