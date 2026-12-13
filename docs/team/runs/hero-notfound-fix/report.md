# Hero and 404 fix report

## What changed

The hero had picked up theme variables where it needed fixed dark fills. In light mode the banner fade and portrait scrim turned near-white behind white and slate text, so the headline lost contrast. I put the obsidian stage back: the section and banner now end at `#0B0E13`, and the left to right scrim fades from `#0B0E13` to transparent. The brand span, the location and trending icons, the active-location dot, and the price labels now use mint `#2FE896` instead of `var(--brand-green)`. Those elements sit on the permanently dark `#161B22` search bar and dropdown, where the light-mode forest green was hard to see. Existing motion, spring easing, and focus rings were left alone.

The 404 page had lost its branded header, status badge, heading, and destination links, and carried three unused imports. I rebuilt it as a Server Component with no `'use client'`. It now has the logo and wordmark, the `Status 404: Page not found` badge, the `We could not find that page` heading, and all four recovery links with the exact copy and routes the test expects. Styling uses the approved tokens (`--bg`, `--card-bg`, `--lead`, `--brand-navy`, `--amber`, `--brand-green`, `--text-main`, `--text-muted`). Every link has the full focus ring with `focus-visible:ring-offset-2`. `Image`, `Home`, `Search`, `Briefcase`, and `LayoutDashboard` are all used. `Zap` was removed.

## Files affected

- `apps/web/components/HeroSection.tsx`
- `apps/web/app/not-found.tsx`
- `docs/team/runs/hero-notfound-fix/report.md` (this report)

No test file was edited. No commit or push was made. Nothing under `apps/web/app/jobs`, `apps/web/app/disputes`, `packages/db`, or backend auth and payment code was touched.

## Verification

I ran the focused tests and lint once before the edits to record the failure. Three tests failed and lint reported three unused-variable warnings. After the edits, run from `apps/web`:

- `npx vitest run components/HeroSection.test.tsx app/not-found.test.tsx`: 2 files passed, 4 of 4 tests passed.
- `npx eslint components/HeroSection.tsx app/not-found.tsx`: no errors, no warnings.
- `npx tsc --noEmit`: no errors.

## Security and accessibility

No secrets, credentials, or network calls were added. The 404 page keeps one `h1`, names every link, gives keyboard users a visible amber focus ring with an offset, and keeps contrast readable in both themes. The hero text now sits on a fixed dark fill, which preserves contrast when the saved theme is light. Motion and reduced-motion behavior were not changed.

## Known limitations

`bash scripts/check-skill-gate.sh` could not run because this Windows host has no `bash`. The documented fallback, `node --test scripts/check-skill-gate.test.mjs`, also shells out to `bash`, so all 23 of its cases reported a null status. That is a host limitation, not a gate regression. None of the rule files the script checks were edited. I did not run a dev server or browser check, so the visual result was verified through the component tests and static review rather than a rendered page.
