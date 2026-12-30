import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import fichiersFixes from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Toutes les pages sont fixes : elles sont lues telles quelles, sans démarrer le moteur du site à chaque visite.
export default defineCloudflareConfig({ incrementalCache: fichiersFixes, enableCacheInterception: true });
