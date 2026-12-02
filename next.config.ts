import type { NextConfig } from "next";

// The site used to be served from Vercel. The self-hosted domain is now the only
// canonical address, so the old Vercel host forwards visitors (and search engines) to it.
//
// Keep the rule tied to that one host. Matching every host would make rab.my.id redirect
// to itself in a loop, and Vercel preview deployments (other hosts) must keep working.
// Next.js anchors the value as ^value$ and matches it against the lower-cased Host header,
// so the dots are escaped.
const LEGACY_HOST_PATTERN = "mohammad-raihan-rabbani\\.vercel\\.app";
const CANONICAL_ORIGIN = "https://rab.my.id";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // Serve AVIF (smallest) then WebP — ~30-50% smaller than PNG/JPEG
    formats: ["image/avif", "image/webp"],
    // Cache optimised images for 30 days (default is 60s in dev)
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: LEGACY_HOST_PATTERN }],
        destination: `${CANONICAL_ORIGIN}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
