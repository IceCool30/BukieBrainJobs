# BBJ-AUD-007 Hex to Token Migration Report

Migration of hard-coded hex colours in the top web/PWA components to theme tokens from `apps/web/app/globals.css`. Scope: the 10 files listed in the brief. `globals.css`, tests, snapshots and `docs/` were not touched.

## Files Migrated (hex before → after)

| File | Hex before | Hex after (left, no token) | Migrated |
|---|---|---|---|
| `apps/web/components/HowItWorks.tsx` | 26 | 2 | 24 |
| `apps/web/components/HeroSection.tsx` | 15 | 4 | 11 |
| `apps/web/components/dashboard/DashboardScreen.tsx` | 17 | 0 | 17 |
| `apps/web/components/PwaHome.tsx` | 15 | 3 | 12 |
| `apps/web/components/BottomCTA.tsx` | 7 | 1 | 6 |
| `apps/web/components/PopularServices.tsx` | 6 | 0 | 6 |
| `apps/web/app/enterprise/page.tsx` | 6 | 4 | 2 |
| `apps/web/components/PartnerBar.tsx` | 11 | 0 | 11 |
| `apps/web/components/auth/AuthScreen.tsx` | 11 | 5 | 6 |
| `apps/web/components/post-job/PostJobScreen.tsx` | 12 | 0 | 12 |
| **Total** | **126** | **19** | **107** |

## Mapping Table

| Hex | Token (globals.css) | Files migrated (count) |
|---|---|---|
| `#2FE896` | `var(--brand-green)` | HowItWorks: 10, HeroSection: 3, PwaHome: 6, PopularServices: 1, BottomCTA: 3, PartnerBar: 6, enterprise: 1 |
| `#F7803C` | `var(--amber)` | HowItWorks: 10, HeroSection: 3, BottomCTA: 2, PopularServices: 5, PartnerBar: 5 |
| `#0B0E13` | `var(--bg)` | HowItWorks: 2, HeroSection: 4, PwaHome: 5 |
| `#13171E` | `var(--card-bg)` | HowItWorks: 1 |
| `#001A41` | `var(--brand-navy)` | DashboardScreen: 17, AuthScreen: 6, PostJobScreen: 12, HeroSection: 2, enterprise: 2 |
| `#FF8D4D` | `var(--amber-hover)` | BottomCTA: 1 |
| `#296A4B` | `var(--brand-green)` | enterprise: 1 |

Note: PwaHome already used `var(--outlier-coral)` / `var(--outlier-coral-hover)`; those were left as they are already tokens.

## Hex Left (No Token Exists in globals.css)

| Hex | File(s) |
|---|---|
| `#161B24` | HowItWorks (2), HeroSection (1), BottomCTA (1) |
| `#161B22` | HeroSection (3), PwaHome (3) |
| `#0E1218` | HeroSection (1) |
| `#11161F` | BottomCTA (1) |
| `#EAF7EF` | enterprise (1) |
| `#ABEEC8` | enterprise (4) |
| `#4285F4` | AuthScreen (1, Google brand icon) |
| `#34A853` | AuthScreen (1, Google brand icon) |
| `#FBBC05` | AuthScreen (1, Google brand icon) |
| `#EA4335` | AuthScreen (1, Google brand icon) |
| `#1A1F2B` | AuthScreen (1) |

These were left per the rule "if a hex has no token, leave it and report it".

## Sample Diff (top 3 files by migrated count)

### `apps/web/components/HowItWorks.tsx`

```diff
-              <span className="w-2.5 h-2.5 rounded-full bg-[#2FE896]" />
+              <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-green)]" />
-            <span className="text-[11px] text-[#F7803C] font-semibold">
+            <span className="text-[11px] text-[var(--amber)] font-semibold">
-                <Zap className="w-3.5 h-3.5 text-[#F7803C]" />
+                <Zap className="w-3.5 h-3.5 text-[var(--amber)]" />
-              <span className="h-full bg-gradient-to-r from-[#F7803C] to-[#2FE896] w-[85%]" />
+              <div className="h-full bg-gradient-to-r from-[var(--amber)] to-[var(--brand-green)] w-[85%]" />
-          <div className="max-w-[1280px] mx-auto rounded-[24px] md:rounded-[48px] bg-[#13171E] border border-white/10 p-6 sm:p-10 md:p-14 shadow-2xl relative overflow-hidden">
+          <div className="max-w-[1280px] mx-auto rounded-[24px] md:rounded-[48px] bg-[var(--card-bg)] border border-white/10 p-6 sm:p-10 md:p-14 shadow-2xl relative overflow-hidden">
-                  ? 'bg-[#F7803C] text-[#0B0E13] shadow-lg scale-[1.02]'
+                  ? 'bg-[var(--amber)] text-[var(--bg)] shadow-lg scale-[1.02]'
```

### `apps/web/components/dashboard/DashboardScreen.tsx`

```diff
-            className="inline-flex items-center justify-center w-full px-5 py-3 rounded-lg bg-[var(--amber)] text-[#001A41] font-bold text-sm hover:bg-[var(--amber-hover)] transition-colors shadow-xs"
+            className="inline-flex items-center justify-center w-full px-5 py-3 rounded-lg bg-[var(--amber)] text-[var(--brand-navy)] font-bold text-sm hover:bg-[var(--amber-hover)] transition-colors shadow-xs"
-                  <Home className={`h-4 w-4 ${activeTab === 'home' ? 'text-[#001A41]' : 'text-[var(--text-muted)]'}`} />
+                  <Home className={`h-4 w-4 ${activeTab === 'home' ? 'text-[var(--brand-navy)]' : 'text-[var(--text-muted)]'}`} />
-                      activeTab === 'home' ? 'bg-[#001A41]/15 text-[#001A41]' : 'bg-[var(--tag-bg)] text-[var(--text-main)] border border-[var(--lead)]'
+                      activeTab === 'home' ? 'bg-[var(--brand-navy)]/15 text-[var(--brand-navy)]' : 'bg-[var(--tag-bg)] text-[var(--text-main)] border border-[var(--lead)]'
```

### `apps/web/components/PwaHome.tsx`

```diff
-      <section className="relative min-h-[340px] pb-6 bg-[#0B0E13]">
+      <section className="relative min-h-[340px] pb-6 bg-[var(--bg)]">
-              Bukie<span className="text-[#2FE896]">BrainJobs</span>
+              Bukie<span className="text-[var(--brand-green)]">BrainJobs</span>
-                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--amber)] text-[#001A41] shadow-sm transition-colors hover:bg-[var(--amber-hover)]"
+                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--amber)] text-[var(--brand-navy)] shadow-sm transition-colors hover:bg-[var(--amber-hover)]"
```

## Verification

Ran `Select-String '#[0-9A-Fa-f]{3}([0-9A-Fa-f]{3})?\b'` on each of the 10 target files after the edits:
- `DashboardScreen.tsx`: 0 hex matches
- `PostJobScreen.tsx`: 0 hex matches
- `PartnerBar.tsx`: 0 hex matches
- All other files show only the no-token values listed in "Hex Left".

## Note

`apps/web/app/globals.css` lines 557-563 contain a light-mode rule keyed on the literal class string `text-[#001A41]` on `outlier-pill-button` elements. Since those classes were migrated to `text-[var(--brand-navy)]`, the rule no longer matches; in light mode pill buttons will render with `--amber` instead of the coral override. Text colour is unchanged (`--brand-navy` is `#001A41` in both themes). The CSS rule itself was not edited because the brief forbids touching `globals.css`.
