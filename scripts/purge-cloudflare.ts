/**
 * Purge the edge-cached HTML pages from Cloudflare, so a deploy is live at
 * once instead of after the 5-minute edge TTL set in server.mjs.
 *
 * Run after each deploy, before IndexNow:  bun run cache:purge
 *
 * Purges only the page URLs in the live sitemap (plus /features, which the
 * sitemap may not list), never /_astro assets: those are content-hashed and
 * keep their year-long cache.
 *
 * Env: CLOUDFLARE_ZONE_ID, and CLOUDFLARE_API_TOKEN with the
 * "Zone → Cache Purge → Purge" permission on the eventparlour.com zone.
 */
const SITE_URL = "https://www.eventparlour.com"
const zoneId = process.env.CLOUDFLARE_ZONE_ID
const token = process.env.CLOUDFLARE_API_TOKEN

if (!zoneId || !token) {
  console.error("Set CLOUDFLARE_ZONE_ID and CLOUDFLARE_API_TOKEN to purge the edge cache.")
  process.exit(1)
}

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
  const res = await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ files }),
  })
  const body = (await res.json()) as { success: boolean; errors?: { message: string }[] }
  if (!body.success) {
    failed = true
    console.error(`Purge failed: ${body.errors?.map((e) => e.message).join("; ") || res.statusText}`)
  }
}

console.log(failed ? "Cloudflare purge: some requests failed" : `Cloudflare purge: ${all.length} page URLs`)
process.exit(failed ? 1 : 0)

export {}
