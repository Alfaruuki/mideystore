import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// This app is fully static (no ISR, no revalidateTag/revalidatePath), so no R2 bucket,
// no D1 database and no Durable Objects are required - prerendered data is served from
// the read-only static-assets incremental cache.
// See https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  // Serves cached prerendered routes without invoking the NextServer.
  enableCacheInterception: true,
});
