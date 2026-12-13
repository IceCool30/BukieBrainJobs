# FAQ Polish Report

- **Date:** 24 November 2026
- **Scope:** FAQSection.tsx and EscrowProtectionTracker.tsx token cleanup, plus an editorial correction to the marketing polish report.
- **Method:** Edits stayed inside the owned files. No backend, database, auth, payment logic, socket service, or native app changes. No commit or push.

## What changed

`apps/web/components/FAQSection.tsx`

- Replaced `transition-all` on the accordion wrapper with `transition-[border-color,background-color,box-shadow]`, kept `duration-200`, and added `ease-[var(--ease-ui-out)]`.
- Added `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] focus-visible:ring-offset-2` to the accordion button.
- Replaced four `#F7803C` uses with `var(--amber)`: the open border, button hover text, help icon, and chevron. The file now has zero hex literals.

`apps/web/components/payment/EscrowProtectionTracker.tsx`

- Replaced four `bg-[#296A4B]` fills with `bg-[var(--brand-green)]`.
- Replaced two `text-[#001A41]` values with `text-[var(--brand-navy)]`.
- Fixed the contrast on all four done-step circles by changing `text-white` to `text-[var(--bg)]`. The numeral is `#0B0E13` on `#2FE896` in dark mode and `#F7F9FC` on `#296A4B` in light mode. Both pairs clear the contrast bar. No hex literals remain in the file.

`docs/team/runs/marketing-polish/report.md`

- Removed every em dash and the non-breaking hyphen in `motion-cleanup`.
- Rewrote line 49 to the verified result. It previously said 18 passed and then claimed two `PwaHome.test.tsx` failures remained. That was wrong. All 18 tests pass.

`docs/team/runs/faq-polish/report.md`

- This report.

## Verification

Command: `npx vitest run components/FAQSection* components/payment components/PwaHome.test.tsx`

Output:

```text
 RUN  v4.1.12 C:/Users/john.bisong/Bukie Workspace/bukiebrainjobs/apps/web


 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  23:16:33
   Duration  5.04s (transform 510ms, setup 299ms, import 1.24s, tests 1.98s, environment 1.17s)
```

`FAQSection*` and `components/payment` matched no test files. `PwaHome.test.tsx` was the only match and it passed.

Command: `npx vitest run app/jobs/PaymentsEscrow.test.tsx`

This is the test file that actually covers `EscrowProtectionTracker`.

Output:

```text
 RUN  v4.1.12 C:/Users/john.bisong/Bukie Workspace/bukiebrainjobs/apps/web


 Test Files  1 passed (1)
      Tests  30 passed (30)
   Start at  23:19:13
   Duration  4.61s (transform 945ms, setup 352ms, import 2.26s, tests 1.06s, environment 637ms)
```

Command: `npx vitest run lib/theme.test.ts components/PwaHome.test.tsx components/VisualBranding.test.tsx`

This confirms the corrected line 49 in the marketing report.

Output:

```text
 RUN  v4.1.12 C:/Users/john.bisong/Bukie Workspace/bukiebrainjobs/apps/web


 Test Files  3 passed (3)
      Tests  18 passed (18)
   Start at  23:16:49
   Duration  4.65s (transform 1.38s, setup 611ms, import 3.81s, tests 1.66s, environment 2.96s)
```

Command: `npx eslint components/FAQSection.tsx components/payment/EscrowProtectionTracker.tsx`

Output: no output, exit code 0.

After the contrast fix I re-ran `npx eslint components/payment/EscrowProtectionTracker.tsx`. Output: no output, exit code 0.

 grep checks after the final edit:

- `transition-all|#` in `FAQSection.tsx`: No matches found.
- hex pattern `#{3,8}` in `EscrowProtectionTracker.tsx`: No matches found.
- non-standard dash characters in `marketing-polish/report.md` and `faq-polish/report.md`: No matches found.

The remaining `text-white` in `EscrowProtectionTracker.tsx` is on the retry button over `bg-[var(--danger)]` at line 156. It is not one of the four green step circles and was left alone.

## Gate script limitation

`bash scripts/check-skill-gate.sh` could not run on this Windows host. PowerShell returned:

```text
bash : The term 'bash' is not recognized as the name of a cmdlet, function, script file, or operable program.
Exit code: 1
```

`node --test scripts/check-skill-gate.test.mjs` also failed all 23 cases with `AssertionError: null !== 0` and `AssertionError: null !== 1`. The fixture at line 30 spawns `bash`, so the null status comes from the missing shell, not from a rule-file defect. The gate declaration was printed and all ten skills were read before the first edit, then re-affirmed before the contrast fix.
