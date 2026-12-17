import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import withSerwistInit from "@serwist/next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(projectRoot, "public");

// Keep only the small brand marks needed by the offline and not-found screens in
// the install-time precache. Hero art and service photos are cached at runtime
// instead of downloading every image on first visit.
const PRECACHE_IMAGE_ALLOWLIST = new Set([
  "/images/logo-icon.png",
  "/images/logo-watermark.png",
]);

// Build the public precache list ourselves so URLs use forward slashes on every
// platform and heavy images never reach the install-time manifest. Passing
// additionalPrecacheEntries also bypasses @serwist/next's Windows glob output.
function collectPrecacheEntries(dir = publicDir, relative = "") {
  const entries = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const relativePath = relative ? `${relative}/${item.name}` : item.name;
    if (item.isDirectory()) {
      entries.push(...collectPrecacheEntries(path.join(dir, item.name), relativePath));
      continue;
    }
    if (
      relativePath === "sw.js" ||
      relativePath === "sw.js.map" ||
      relativePath.startsWith("swe-worker-")
    ) {
      continue;
    }
    const url = `/${relativePath}`;
    if (url.startsWith("/images/") && !PRECACHE_IMAGE_ALLOWLIST.has(url)) {
      continue;
    }
    const revision = crypto
      .createHash("md5")
      .update(fs.readFileSync(path.join(dir, item.name)))
      .digest("hex");
    entries.push({ url, revision });
  }
  return entries;
}

const precacheEntries = collectPrecacheEntries().sort((a, b) =>
  a.url.localeCompare(b.url)
);

const withSerwist = withSerwistInit({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
  // Only the offline fallback should reload. A global refresh discards open forms.
  reloadOnOnline: false,
  // The offline HTML references build-specific chunks and is not a public file.
  additionalPrecacheEntries: [
    ...precacheEntries,
    { url: "/offline", revision: crypto.randomUUID() },
  ],
});

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  transpilePackages: [
    '@bukiebrainjobs/api-types',
    '@bukiebrainjobs/db',
    '@bukiebrainjobs/store',
    '@bukiebrainjobs/types',
    '@bukiebrainjobs/ui',
    '@bukiebrainjobs/utils',
    '@bukiebrainjobs/validation',
  ],
  serverExternalPackages: ['@prisma/client', 'prisma'],
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default withSerwist(nextConfig);
