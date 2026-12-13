# Light mode contrast fix, evidence report

Run date: Nov 25, 2026
Scope: public web and PWA marketing surfaces, five source files plus this report.

## What changed

The mobile hero in PwaHome had lost its dark photo scrim in light mode. It is back as fixed obsidian gradients. Every green accent inside the hero and the dark search dropdown now uses the fixed `#2FE896` value. The `View all` link on the page canvas still uses `--brand-green`.

HowItWorks was the worst case. Its dark stage card used `bg-[var(--card-bg)]`, which turns white in light mode while its own text stays white. The card now uses `bg-[#13171E]`. Amber and green accents inside that stage use fixed `#F7803C` and `#2FE896`, so the preview looks the same in both themes. The active tab uses coral with navy text, and the tab number matches it. Focus rings and easing were left alone.

BottomCTA had lost the dark stop at the lower right of its gradient. That stop is back as `#0B0E13`, and its checklist and glow use fixed amber and green. Both CTA buttons kept their existing classes and focus rings.

In globals.css, `@theme` became `@theme inline`, light mode gained `--amber-text: #FFFFFF`, and the light-mode amber fill rule now covers pill buttons, plain controls, both navy spellings, and direct-child labels or icons through `:has`. The coral hover rule was widened to match.

robots.ts no longer disallows `/services/[serviceId]`.

## Evidence

Verification ran from apps/web.

- `npx vitest run components/PwaHome.test.tsx components/VisualBranding.test.tsx components/HeroSection.test.tsx app/page.test.tsx app/jobs/PaymentsEscrow.test.tsx`: 5 files, 48 tests, all passed.
- `npx eslint components/PwaHome.tsx components/HowItWorks.tsx components/BottomCTA.tsx app/robots.ts`: 0 errors. Four unused-import warnings remain in HowItWorks (`ArrowRight`, `BadgeCheck`, `Sparkles`, `CreditCard`). They predate this fix and were left untouched.
- `npx tsc --noEmit`: clean.
- `transition-all` across apps/web/components and apps/web/app: 0 matches.
- CSS compile check with the installed Tailwind 4.3.5: `.font-display` emits `font-family: var(--font-display, var(--font-body))`, while the plain `@theme` variant emits `var(--font-display)` with no fallback. The light theme compiles with `--amber-text: #FFFFFF`, and the widened amber selector emits 5 base rules and 5 hover rules using `--outlier-coral` and `--outlier-coral-hover`.

## Accessibility and security

Text over photography and inside dark stages now has a fixed dark backing with fixed light accents, so light mode no longer produces white on white or dark on dark. Amber controls paired with navy text get a coral fill in light mode at about 6.6 to 1. `bg-[var(--amber)] text-[var(--amber-text)]` resolves to white on `#C2410C`, about 5.18 to 1. Keyboard focus rings, button labels, and navigation behavior were not changed. No secrets, network calls, or persistence logic were touched.

## Files

- apps/web/components/PwaHome.tsx
- apps/web/components/HowItWorks.tsx
- apps/web/components/BottomCTA.tsx
- apps/web/app/globals.css
- apps/web/app/robots.ts
- docs/team/runs/light-mode-contrast-fix/report.md

## Known limitation

The Tailwind 4.3.5 compile still emits `--font-display: var(--font-display, var(--font-body))` inside `@layer theme { :root, :host { ... } }` even with `@theme inline`. The emitted `.font-display` utility carries the fallback, so the cycle no longer blanks the display font. A full `npm run build` was not run locally because this repository sends heavy builds to Google Cloud Shell. The CSS was verified by compiling globals.css with the installed Tailwind PostCSS plugin instead. The gate regression script shells out to bash, which is not installed on this Windows host, so that check could not execute here. The ten skills were loaded and the gate was declared before any edit.
