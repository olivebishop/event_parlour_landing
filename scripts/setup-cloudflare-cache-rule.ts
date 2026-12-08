/**
 * Create or update the "HTML pages" Cache Rule on eventparlour.com, so the
 * edge caches prerendered pages for the time server.mjs sets in
 * Cloudflare-CDN-Cache-Control. Safe to re-run: it replaces its own rule
 * (matched by description) and leaves every other cache rule alone.
 *
 *   bun run cache:setup
 *
 * The expression skips the Markdown twin (Accept: text/markdown) and the
 * iMessage crawler (Twitterbot in its User-Agent), so the cached copy is
 * always the plain HTML page. Keep it in step with AGENTS.md.
 */
import { cf, cfErrors, zoneId } from "./cloudflare-zone"

const DESCRIPTION = "HTML pages"
const EXPRESSION =
  '(http.host eq "www.eventparlour.com" and not http.request.uri.path contains "." and not starts_with(http.request.uri.path, "/api/") and not any(http.request.headers["accept"][*] contains "text/markdown") and not lower(http.user_agent) contains "twitterbot")'

const rule = {
  description: DESCRIPTION,
  expression: EXPRESSION,
  action: "set_cache_settings",
  action_parameters: {
    cache: true,
    edge_ttl: { mode: "respect_origin" },
    browser_ttl: { mode: "respect_origin" },
  },
  enabled: true,
}

type Rule = Omit<typeof rule, "id"> & { id?: string }
type Ruleset = { id: string; rules?: Rule[] }

const zone = await zoneId()
const phase = `/zones/${zone}/rulesets/phases/http_request_cache_settings/entrypoint`

const current = await cf<Ruleset>(phase)
let rules: Rule[] = []
if (current.body.success) {
  rules = current.body.result.rules ?? []
} else if (current.status !== 404) {
  console.error(`Could not read cache rules: ${cfErrors(current.body)}`)
  process.exit(1)
}

const existing = rules.findIndex((r) => r.description === DESCRIPTION)
// Strip read-only fields; Cloudflare matches rules by id when one is given.
const keep: Rule[] = rules.map(({ id, description, expression, action, action_parameters, enabled }) => ({
  id,
  description,
  expression,
  action,
  action_parameters,
  enabled,
}))
if (existing >= 0) keep[existing] = { ...rule, id: rules[existing].id }
else keep.push(rule)

const saved = await cf<Ruleset>(phase, { method: "PUT", body: JSON.stringify({ rules: keep }) })
if (!saved.body.success) {
  console.error(`Could not save the cache rule: ${cfErrors(saved.body)}`)
  process.exit(1)
}
console.log(`Cache rule "${DESCRIPTION}" ${existing >= 0 ? "updated" : "created"} (${keep.length} cache rule(s) on the zone).`)

export {}
