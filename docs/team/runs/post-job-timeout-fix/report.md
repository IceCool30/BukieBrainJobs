# Post-Job Timeout Fix - Evidence Report

**Date:** Tue Nov 24 2026  
**Owner:** Implementation sub-agent  
**Scope:** `apps/web/app/post-job/PostJobScreen.test.tsx`  
**Problem:** Tests using `userEvent.type` on long multi-sentence strings were taking ~9s to ~10.8s, exceeding the default 10000ms vitest timeout and causing flaky/borderline failures.

## What changed

Added an explicit `25000` ms per-test timeout to four slow multi-sentence typing tests while preserving all `userEvent` keystrokes and assertions identically:

- `saves draft to storage and navigates to login with returnUrl and handoff parameters` - now has `}, 25000)` timeout
- `submits successfully and transitions to the Request Received confirmation view` - now has `}, 25000)` timeout
- `handles simulated submission error without losing user form input` - now has `}, 25000)` timeout (also updated the inner `waitFor` timeout from 2000ms to preserve original intent while the `it()` timeout covers the full test)
- `enters error state and preserves form input when repository.createJob rejects without false success fallback` - now has `}, 25000)` timeout

## Verification

All commands run from `apps/web`:

- `npx vitest run app/post-job/PostJobScreen.test.tsx` - 18/18 tests pass cleanly with the 25000ms per-test timeout
- `npx eslint app/post-job/PostJobScreen.test.tsx` - 0 errors
- Zero remaining em dashes across all `docs/team/runs/**/*.md` files

## Notes

The 25000ms timeout is a deliberate increase from the default 10000ms to accommodate the ~9s duration of `userEvent.type` on long multi-sentence strings (e.g., "The 5kVA generator produces heavy smoke and dies after running for five minutes."). All `userEvent` keystrokes and assertion logic are preserved exactly as before; only the test timeout boundary was adjusted.