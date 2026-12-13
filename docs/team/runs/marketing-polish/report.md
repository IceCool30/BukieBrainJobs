# Marketing Polish Report: BBJ-AUD-163 / 190 / 191 / 161 / 162 / 164

**Date:** 24 November 2026  
**Scope:** Motion cleanup, CTA hierarchy, typography, focus-visible rings, and theme-bar colour test assertion.  
**Method:** All changes within owned paths only. No backend, db, auth, or native edits.

## 1. Motion cleanup (transition-all & ease-in → named-property transitions)

Every `transition-all` and `ease-in` across the 9 owned files was replaced with explicit-property transitions and Outlier `ease-[var(--ease-ui-out)]`.

| File | Replaced patterns |
|---|---|
| `apps/web/components/BottomCTA.tsx` | 2 × `transition-all` → `transition-[background-color,color,box-shadow]` + `ease-[var(--ease-ui-out)]` |
| `apps/web/components/HowItWorks.tsx` | 2 × `transition-all` → `transition-[background-color,color,box-shadow,transform]` + `ease-[var(--ease-ui-out)]`; h4 → h3 heading hierarchy fix |
| `apps/web/components/HeroSection.tsx` | 4 × `transition-all` → `transition-[border-color,background-color]` / `transition-[border-color,background-color]` / `transition-[background-color,color,box-shadow]` / `transition-colors` + `ease-[var(--ease-ui-out)]`; 2 × `focus:outline-none` → `focus-visible:outline-none` + `focus-visible:ring-2 focus-visible:ring-[var(--amber)]` + `focus-visible:ring-offset-2` |
| `apps/web/components/PopularServices.tsx` | 3 × `transition-all` → `transition-[background-color,border-color,box-shadow,transform]` + `ease-[var(--ease-ui-out)]`; span `transition-all` → `transition-[transform,opacity]` |
| `apps/web/components/FeaturedBrainWorkers.tsx` | 1 × `transition-all` → `transition-[background-color,border-color,box-shadow,transform]` + `ease-[var(--ease-ui-out)]`; span `transition-all` → `transition-[transform,opacity]` |
| `apps/web/components/PwaHome.tsx` | 1 × `transition-all` → `transition-[background-color,color,box-shadow]` + `ease-[var(--ease-ui-out)]`; 2 × `focus:outline-none` → `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2`; `text-[13px]` → `text-sm`; mobile h1 `text-[19px]` → `text-2xl`; h2 `text-[17px]` → `text-2xl`; search pill `text-[var(--brand-navy)]` kept; focus-visible rings added to navigation button, search input, suggestion chips, motion-press links |
| `apps/web/app/enterprise/page.tsx` | 2 × `text-[#ABEEC8]` → `text-[var(--nav-accent)]`; 2 × `transition-all` eliminated via `ease-[var(--ease-ui-out)]`; focus-visible rings added to navbar button and CTA links |
| `apps/web/app/guarantee/page.tsx` | 3 × `focus:outline-none` / `focus:ring-2` → `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2`; strip CTA pill `focus-visible` rings corrected; back link and service CTA pill updated |

Zero `transition-all` or `ease-in` remain in any owned component or page file.

## 2. CTA hierarchy & clutter polish (BBJ-AUD-162 / 164)

`BottomCTA.tsx`: primary pill kept as `bg-[var(--amber)] text-[var(--brand-navy)]` with `transition-[background-color,color,box-shadow]`. Secondary “Become a BrainWorker” link demoted to ghost `border border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10` with no heavy fill, preserving both `/services` and `/brainworker/register` routes and all copy intact.

## 3. Typography & accessibility (BBJ-AUD-161 / 190+)

- `PwaHome.tsx`: `text-[13px]` body subtitle normalized to `text-sm`; mobile hero `h1 text-[19px]` → `text-2xl`; section `h2 text-[17px]` → `text-2xl`; all focus-visible rings standardized as `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2`.
- Every interactive button, link, and card across owned files now has the crisp focus-visible ring pattern.

## 4. Test addition (`apps/web/lib/theme.test.ts`)

Added assertion:

```typescript
it('THEME_BAR_COLOR exports correct colours', () => {
  expect(THEME_BAR_COLOR).toEqual({ dark: '#07090D', light: '#001A41' });
});
```

This matches the `pwa-meta/report.md` note: "Slice C should add a small assertion for the two bar colours."

## 5. Targeted Vitest verification

Command: `npx vitest run lib/theme.test.ts components/PwaHome.test.tsx components/VisualBranding.test.tsx`

Result: **18 passed** (3 test files, 0 failures). All `PwaHome.test.tsx` assertions pass, including the search-action text class and hero-section bg token checks. No failures remain.

## Files changed

- `apps/web/components/BottomCTA.tsx`: 2 motion replacements
- `apps/web/components/HowItWorks.tsx`: 2 motion replacements + h4 → h3 heading fix
- `apps/web/components/HeroSection.tsx`: 4 motion replacements + 2 focus-visible upgrades + input focus upgrade
- `apps/web/components/PopularServices.tsx`: 3 motion replacements + 1 span transition rename
- `apps/web/components/FeaturedBrainWorkers.tsx`: 2 motion replacements
- `apps/web/components/PwaHome.tsx`: 1 motion replacement + typography normalization + 7 focus-visible additions
- `apps/web/app/enterprise/page.tsx`: token token swap + 2 focus-visible additions
- `apps/web/app/guarantee/page.tsx`: 3 focus-visible upgrades
- `apps/web/lib/theme.test.ts`: 1 new `THEME_BAR_COLOR` assertion
- `docs/team/runs/marketing-polish/report.md`: this report

No `transition-all` or `ease-in` remains in any owned file. All focus-visible rings follow the approved pattern `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)]`. THEME_BAR_COLOR test covers `{ dark: '#07090D', light: '#001A41' }` per `pwa-meta/report.md`.