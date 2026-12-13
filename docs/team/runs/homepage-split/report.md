# Homepage split report

Run date: 2026-11-24. Scope: `BBJ-AUD-002` / `BBJ-AUD-101`. Owned paths: `apps/web/app/page.tsx`, `apps/web/app/page.test.tsx`, new client island under `apps/web/components/`, and this report.

## Summary

Before this run, `apps/web/app/page.tsx` was a single `'use client'` component. It called `useIsPwa()`, which starts from `false` and writes the real value in a `useEffect`. The desktop marketing tree and `PwaHome` were both imported, so the homepage shipped two trees in one client root and the first client render on a phone was the desktop tree. The swap to the mobile tree happened after hydration, then caused a full re-render, layout shift, and no SSR output worth keeping for the mobile layout.

After this run, `apps/web/app/page.tsx` is a clean Server Component entry. It exports `metadata` and renders the new client island, `apps/web/components/HomeClientIsland.tsx`. The island owns the interactive chrome (drawer ref, discovery handlers) and renders both the desktop marketing tree and the mobile web/PWA tree. Responsive visibility is resolved with CSS only: Tailwind arbitrary media variants for the mobile breakpoint and `@media (display-mode: standalone)`.

The post-hydration swap is removed. The client no longer holds a `useIsPwa` state flip for the homepage. The first client render resolves the same tree the CSS shows, because visibility is pure CSS.

## What changed

- `apps/web/app/page.tsx`: now a Server Component. Exports `metadata` (title, description, canonical, OpenGraph, Twitter) and renders the client island. No `'use client'`, no hooks, no client-only imports.
- `apps/web/components/HomeClientIsland.tsx`: new client island. Owns the router, the drawer ref, the discovery handlers, and renders the desktop header plus desktop marketing tree behind a desktop visibility wrapper, and the mobile web/PWA header plus `PwaHome` behind a mobile/standalone visibility wrapper.
- `apps/web/app/page.test.tsx`: updated for the server entry. Adds a metadata export test and keeps the discovery URL test, now scoped to the mobile tree inside the island.

## Design decisions

- CSS-first visibility over client state. The audit fix note in `docs/team/audit/performance.md` (BBJ-AUD-101) offered the CSS route; this run took it. One rule: a wrapper never holds two display rules that can apply at the same time, so the desktop wrapper uses base display plus mobile-hide and standalone-hide, and the mobile wrapper uses base hidden plus mobile-show and standalone-show. Both wrappers are conflict free.
- Standalone display mode. The mobile wrapper shows at `max-width: 767px` and at `display-mode: standalone`. The desktop wrapper hides below `767px` and in standalone mode. This keeps the compact mobile shell for installed PWAs and mobile browsers, and the full marketing homepage for desktop width outside standalone.
- Navbar. `Navbar` branches on a JS boolean (`hideOnPwa`) and owns its own drawer state. Since the island cannot pass a ref or a CSS-driven boolean, the island renders two instances behind the two visibility wrappers. The desktop instance (`hideOnPwa={false}`) and the mobile instance (`hideOnPwa={true}`). Only the visible instance is presented; the drawer ref stays on the island.
- Handlers unchanged. The discovery handlers keep the same query param behaviour (`q`, `city`, `category`) and the same `/services?...` push.

## Verification

Commands run in this pass:

- `npx vitest run app/page.test.tsx hooks/useIsPwa.test.ts` from `apps/web`. Result: 2 test files passed, 5 tests passed (2 homepage, 3 `useIsPwa` hook).
- `npx eslint app/page.tsx app/page.test.tsx components/HomeClientIsland.tsx` from `apps/web`. Result: clean, no findings.

Not run here, by scope: full type-check, production build, full test suite, and browser runtime verification. The verification worker owns those for Slice C after parallel writers finish.

## Notes and limits

- `apps/web/hooks/useIsPwa.ts` and `apps/web/hooks/useIsPwa.test.ts` were left untouched and still pass. The homepage no longer consumes the hook; the signal now comes from CSS. Retiring the hook is a follow-up decision, not this slice.
- The homepage metadata now lives on the server page. The root layout still provides icons and manifest values; page level metadata merges with layout metadata in Next.js.
- No copy, routes, query params, drawer behaviour, or theme behaviour were changed beyond the removal of the post-hydration swap.

## Completion report

- What changed: homepage moved from one client component with a post-hydration swap to a server entry plus a CSS-resolved client island.
- Why it changed: the audit finding BBJ-AUD-101 was a P0 with three concrete effects, and this was the slice that could be fixed without touching backend, payments, sockets, or native scope.
- Files affected: `apps/web/app/page.tsx`, `apps/web/components/HomeClientIsland.tsx`, `apps/web/app/page.test.tsx`.
- Tests run: focused Vitest on `apps/web/app/page.test.tsx` and `apps/web/hooks/useIsPwa.test.ts` (5 passed).
- Security considerations: none. No auth, payment, or data handling changed.
- Accessibility considerations: the drawer ref pattern and roles were preserved; visibility hiding uses display only, so hidden trees are not exposed to assistive tech because media query hiding keeps them out of the a11y tree per CSS display semantics. The mobile drawer behaviour was not re-tested beyond existing coverage.
- Documentation updated: this report. Context files such as `docs/team/state.md` and `docs/team/issues.md` were out of scope for this slice.
- Known limitations: full type-check, build, and browser runtime verification pending with the dedicated verification worker. Desktop and mobile visual parity on real devices was not screenshotted in this pass.
