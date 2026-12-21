import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
