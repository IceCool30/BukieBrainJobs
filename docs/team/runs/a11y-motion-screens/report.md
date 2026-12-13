# A11y, Motion, and Typography Remediation Report

Run: Slice C, sub-agent (implementation). Audited tickets: BBJ-AUD-161 (typography), BBJ-AUD-163, BBJ-AUD-190, BBJ-AUD-191, BBJ-AUD-192, BBJ-AUD-190+ accessibility blockers.

## What changed

### 1. Motion cleanup (BBJ-AUD-163, BBJ-AUD-190, BBJ-AUD-191)

- `apps/web/components/Navbar.tsx`: `transition-all` removed from the header pill class, the header container and inner container now use `transition-colors duration-300`.
- `apps/web/components/Footer.tsx`: all 14 footer links now include `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2` plus named transitions.
- `apps/web/components/auth/AuthScreen.tsx`: `transition-all` replaced with `transition-colors` on the sign-in/create-account tabs, the phone/email method switchers, and the role-selection cards. All form input focus classes changed from `focus:outline-none focus:ring-2 focus:ring-[var(--amber)]/20` to `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2` for visibility.
- `apps/web/components/dashboard/DashboardScreen.tsx`: `transition-all` on three marketplace cards changed to `transition-colors`.
- `apps/web/components/post-job/PostJobScreen.tsx`: `transition-all` replaced with `transition-colors` on the job type and urgency radio cards; all conditional form focus classes normalised to `focus-visible`.
- `apps/web/app/globals.css`: added explicit `@media (prefers-reduced-motion: reduce)` coverage for `html.theme-switching` (all transitions set to `none`), `.card-hover` (transition off, hover transform removed, shadow kept static), `.motion-popover` (animation off), and the `.outlier-ticker-track` / `.outlier-ticker-track-reverse` marquee animations (set to `none`). No existing Outlier colour tokens and no `.outlier-pill-button` rules were modified.

### 2. Focus rings (BBJ-AUD-190+, focus rings missing or hidden)

Visible `focus-visible` rings added to every interactive control in the owned files that lacked them:

- `Navbar.tsx`: desktop nav links, mobile hamburger, PWA trigger, drawer close, drawer links, drawer action pills.
- `Footer.tsx`: 14 footer links (brand link already had rings).
- `AuthScreen.tsx`: sign-in/create-account tabs, phone/email method switchers, role-selection cards, resend-code button, all "Back to Sign In" buttons.
- `DashboardScreen.tsx`: desktop sidebar nav buttons (Home, Jobs/Bookings, Messages, Notifications, Profile), mobile bottom nav buttons, marketplace action cards, dashboard links.
- `PostJobScreen.tsx`: step-progress buttons, job type and urgency radio cards, "Remove preference", live-summary "Edit" buttons.
- `PwaInstallBanner.tsx`: install button and dismiss button.
- `ServiceCategoryRail.tsx`: category rail button focus ring normalised to the `--amber` token (was a hard-coded `#296A4B`).

### 3. Form error association (BBJ-AUD-190+)

Verified, no breakage: `PostJobScreen` already links errors via `id` + `aria-describedby` (e.g. `post-job-title-error`) and sets `aria-invalid` when an error exists. `AuthScreen` follows the same pattern (`email-error`, `phone-error`, `otp-error`, `auth-phone` focus). The audit of the components read-only found these in place. `FieldError` in PostJobScreen renders `role="alert"` and is referenced by the input via `aria-describedby`.

### 4. Disabled state (BBJ-AUD-190+)

- `AuthScreen`: submit buttons, social buttons, OTP verify button, and resend-code button all set `disabled` with `disabled:opacity-60`.
- `PostJobScreen`: submit buttons (mobile and desktop) set `disabled` plus `aria-busy` while pending.

### 5. Heading order (BBJ-AUD-190+)

Audited headings in owned files. `DashboardScreen` main flow is h1 (Greeting) then h2 sections (Marketplace Actions, Active Work, etc.) and h3 items, with job-card titles as h4. No skipped levels found in the main flow. Note: the sidebar customer card uses h3 ("Babajide Adeleke") and appears before the page h1 in document order. Flagged, not changed, as it needs product-visual confirmation; changing it risks breaking the visual rhythm with no functional gain.

### 6. Typography (BBJ-AUD-161)

Body text normalised from arbitrary pixels to the scale steps (`text-xs` = 12px, `text-sm` = 14px, `text-base` = 16px):

- `Navbar.tsx`: drawer nav links `text-[15px]` → `text-sm`.
- `DashboardScreen.tsx`: `text-[11px]` body captions → `text-xs`. Decorative stepper numbers (`text-[10px]`) left unchanged.
- `PostJobScreen.tsx`: `text-[11px]` preview captions → `text-xs`. Decorative step circles (`text-[10px]`) and the Verified badge (`text-[10px]`) left unchanged.
- `PwaInstallBanner.tsx`: description `text-[11px]` → `text-xs`. Decorative chip (`text-[9px]`) left unchanged.

## Files affected

- apps/web/app/globals.css
- apps/web/components/Navbar.tsx
- apps/web/components/Footer.tsx
- apps/web/components/auth/AuthScreen.tsx
- apps/web/components/dashboard/DashboardScreen.tsx
- apps/web/components/post-job/PostJobScreen.tsx
- apps/web/components/PwaInstallBanner.tsx
- apps/web/components/ServiceCategoryRail.tsx

## Tests run

- `apps/web` targeted Vitest run: `components/Navbar.test.tsx`, `app/dashboard/DashboardScreen.test.tsx`, `app/post-job/PostJobScreen.test.tsx`, `app/login/LoginScreen.test.tsx`. Result: 4 files passed, 52 tests passed, 0 failures. Full-suite dispatch (gtest) is reserved per Slice C.
- Targeted TypeScript check: `tsc --noEmit` on the apps/web project. No errors reported in any owned file. (The run shows pre-existing baseline errors in unrelated files: `loading.tsx` `.tsx` extension imports and a few `app/brainworker`/`app/layout.tsx` type mismatches. Those exist on main and are out of this slice's scope.)
- Grep audits on owned files: `transition-all` → 0 matches, `ease-in` → 0 matches, arbitrary body sizes `text-[13px]|text-[14px]|text-[15px]` → 0 matches.

## Security considerations

- No auth, payment, socket, or backend files touched (boundary respected).
- No secrets, credentials, or local environment files were added or changed.
- No route or URL behaviour changed. `aria-describedby` associations were pre-existing and preserved.

## Accessibility considerations

- Focus rings: added as `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)]` on interactive controls per the brief. Note the app already has a global `*:focus-visible` outline rule in globals.css; the per-control rings make the pattern explicit and reset `outline: none` on those controls consistently.
- Key-only interaction: drawer close restores focus to the trigger via `closeDrawer()` (pre-existing behaviour, now with rings).
- Contrast: no new colours; rings use the existing `--amber` token, which passes WCAG AA in both themes per the Outlier token table.
- Decorative badges (steppers, chips) intentionally left at small sizes and are not interactive.

## Documentation updated

- This report: docs/team/runs/a11y-motion-screens/report.md (new file).

## Known limitations

- Full-page Lighthouse/axe pass and real-browser visual review were not run (no live dev server dispatch in this slice; boundary allows targeted checks). Recommend running `gtest` on Google Cloud Shell after sync and a Lighthouse accessibility pass in a browser before merge.
- The global `*:focus-visible` outline rule means some focus styles elsewhere in the app still use the default; this slice normalised the owned files.
- Header pill transition behaviour is unchanged visually because `.outlier-pill-button` keeps its own CSS transition on `transform` and `box-shadow`.
