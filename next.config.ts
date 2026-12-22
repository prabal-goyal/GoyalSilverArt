import type { NextConfig } from "next";

// Basic hardening headers. No Content-Security-Policy yet: Google Tag Manager
// loads scripts from many origins, so a CSP needs testing against GTM first.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  headers() {
    return Promise.resolve([{ source: "/:path*", headers: securityHeaders }]);
  },
  // The old Vercel address still serves the site; send it to the real domain
  // so search engines see one copy. Matches that exact host only, so
  // localhost and preview deployments are unaffected. Keep in step with
  // siteConfig.url.
  redirects() {
    return Promise.resolve([
      {
        source: "/:path*",
        has: [{ type: "host", value: "goyal-silver-art.vercel.app" }],
        destination: "https://www.goyalsilverart.in/:path*",
        permanent: true,
      },
    ]);
  },
};

export default nextConfig;
