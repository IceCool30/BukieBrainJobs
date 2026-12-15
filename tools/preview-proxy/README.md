# Preview proxy for Nigerian testers

The Vercel preview link (`*.vercel.app`) is unreachable from Nigerian networks because the route to Vercel's anycast addresses fails there. The deployment itself is healthy. Re-importing the project does not change the anycast addresses, so it does not help.

This worker puts Cloudflare's Lagos edge in front of the same production deployment. Testers then reach a `workers.dev` URL that works on Nigerian phones and PCs. Free tier, no custom domain, no card.

## One-time setup (about 5 minutes)

1. Create a free Cloudflare account at https://cloudflare.com (email only, no payment).
2. In this folder, run:
   ```
   npx wrangler login
   ```
   A browser opens to authorize the CLI.
3. Deploy:
   ```
   npx wrangler deploy
   ```
4. The command prints a URL like `https://bukiebrainjobs-preview.<your-subdomain>.workers.dev`. Share that URL with testers.

## What it does

- Forwards every request to `https://bukie-brain-jobs.vercel.app` (the real production deployment).
- Adds `x-robots-tag: noindex, nofollow` so the preview is not indexed.
- Sends HTML with `cache-control: no-store` so testers always see the newest deploy.
- Static assets keep Vercel's caching headers.

## After the Vercel domain issue is fixed

Once a real custom domain is attached to the Vercel project through Cloudflare proxy, this worker is no longer needed. Delete it with `npx wrangler delete` in this folder.
