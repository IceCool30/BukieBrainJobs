// Cloudflare Worker: reachable preview front for the Vercel deployment.
// Purpose: Nigerian ISPs cannot reach Vercel's anycast addresses for
// *.vercel.app. This worker runs on Cloudflare's Lagos edge and proxies to the
// production deployment, so testers get a working preview URL on workers.dev.
// Preview-only. Not part of the product backend.

const ORIGIN = 'https://bukie-brain-jobs.vercel.app';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = ORIGIN + url.pathname + url.search;

    // Forward the request to the Vercel deployment. Cloudflare sets the Host
    // header from the target URL, which Vercel uses to route to the project.
    const originRequest = new Request(target, request);
    let response;
    try {
      response = await fetch(originRequest);
    } catch (error) {
      return new Response('Preview origin unreachable. Try again shortly.', {
        status: 502,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }

    const headers = new Headers(response.headers);
    // Never cache HTML at the edge, so testers always see the latest deploy.
    if ((headers.get('content-type') || '').includes('text/html')) {
      headers.set('cache-control', 'no-store');
    }
    // The preview is for testers; keep it out of search results.
    headers.set('x-robots-tag', 'noindex, nofollow');

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
