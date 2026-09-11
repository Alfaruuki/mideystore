import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images are served straight from /public: Next's image optimizer needs sharp,
  // which is not available in the Cloudflare Workers runtime.
  images: {
    unoptimized: true,
  },
  // pg and pg-cloudflare publish workerd-specific conditional exports. Left to itself
  // Next resolves the "node"/"default" conditions, so keep them external and let the
  // OpenNext bundler resolve the "workerd" entrypoints:
  // https://opennext.js.org/cloudflare/howtos/workerd
  serverExternalPackages: ["pg", "pg-cloudflare"],
  // Belt and braces for the same problem: pg-cloudflare's "default" condition is
  // dist/empty.js, so Next's file tracing copies only that stub, while the OpenNext
  // bundler needs dist/index.js and fails with: Could not resolve "pg-cloudflare".
  // Force the whole package into the trace.
  outputFileTracingIncludes: {
    '/*': ['./node_modules/pg-cloudflare/**/*'],
    '/api/**': ['./node_modules/pg-cloudflare/**/*'],
  },
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Makes Cloudflare bindings available during `next dev`.
initOpenNextCloudflareForDev();
