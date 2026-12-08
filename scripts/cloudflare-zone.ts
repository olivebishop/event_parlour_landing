/**
 * Shared by the Cloudflare cache scripts. Reads CLOUDFLARE_API_TOKEN, or
 * falls back to CF_API_TOKEN (the social-card token) when that one also has
 * the zone permissions below. CLOUDFLARE_ZONE_ID is optional: looked up from
 * the zone name when unset.
 * Bun loads .env automatically, so locally these can live there.
 *
 * Token: My Profile → API Tokens → Create Custom Token, zone eventparlour.com:
 *   Zone → Zone → Read, Zone → Cache Rules → Edit, Zone → Cache Purge → Purge
 */
export const ZONE_NAME = "eventparlour.com"
const API = "https://api.cloudflare.com/client/v4"

type CfResponse<T> = { success: boolean; errors?: { code: number; message: string }[]; result: T }

export function cfToken(): string {
  const token = process.env.CLOUDFLARE_API_TOKEN || process.env.CF_API_TOKEN
  if (!token) {
    console.error("Set CLOUDFLARE_API_TOKEN or CF_API_TOKEN (see scripts/cloudflare-zone.ts for the permissions).")
    process.exit(1)
  }
  return token
}

export async function cf<T>(path: string, init: RequestInit = {}): Promise<{ status: number; body: CfResponse<T> }> {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${cfToken()}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  })
  return { status: res.status, body: (await res.json()) as CfResponse<T> }
}

export function cfErrors(body: CfResponse<unknown>): string {
  return body.errors?.map((e) => `${e.code}: ${e.message}`).join("; ") || "unknown error"
}

export async function zoneId(): Promise<string> {
  if (process.env.CLOUDFLARE_ZONE_ID) return process.env.CLOUDFLARE_ZONE_ID
  const { body } = await cf<{ id: string }[]>(`/zones?name=${ZONE_NAME}`)
  const id = body.success ? body.result[0]?.id : undefined
  if (!id) {
    console.error(`Could not find the ${ZONE_NAME} zone (${cfErrors(body)}). Give the token access to the eventparlour.com zone with Zone → Zone → Read, Cache Rules → Edit and Cache Purge → Purge.`)
    process.exit(1)
  }
  return id
}
