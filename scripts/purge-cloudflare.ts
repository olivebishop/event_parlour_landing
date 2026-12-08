/**
 * Purge the edge-cached HTML pages from Cloudflare, so a deploy is live at
 * once instead of after the 5-minute edge TTL set in server.mjs.
 *
 * Run after each deploy, before IndexNow:  bun run cache:purge
 *
 * Purges only the page URLs in the live sitemap (plus / and /features),
 * never /_astro assets: those are content-hashed and keep their year-long
 * cache. Env: see scripts/cloudflare-zone.ts.
 */
import { cf, cfErrors, zoneId } from "./cloudflare-zone"

const SITE_URL = "https://www.eventparlour.com"

const zone = await zoneId()
const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text()
const urls = new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1].trim())
    .filter((url) => url.startsWith(SITE_URL)),
)
urls.add(`${SITE_URL}/`)
urls.add(`${SITE_URL}/features`)

// Cloudflare accepts at most 30 URLs per purge request on every plan.
const all = [...urls]
let failed = false
for (let i = 0; i < all.length; i += 30) {
  const files = all.slice(i, i + 30)
  const { body } = await cf(`/zones/${zone}/purge_cache`, { method: "POST", body: JSON.stringify({ files }) })
  if (!body.success) {
    failed = true
    console.error(`Purge failed: ${cfErrors(body)}`)
  }
}

console.log(failed ? "Cloudflare purge: some requests failed" : `Cloudflare purge: ${all.length} page URLs`)
process.exit(failed ? 1 : 0)
