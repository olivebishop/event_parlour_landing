import { ConsentManagerDialog, ConsentManagerProvider, useConsentManager } from "@c15t/react"
import { useEffect } from "react"
import { COOKIE_PREFERENCES_REQUEST, OPEN_COOKIE_PREFERENCES_EVENT } from "@/lib/cookie-preferences"

function CookiePreferencesListener() {
  const { setIsPrivacyDialogOpen } = useConsentManager()
  useEffect(() => {
    const open = () => {
      delete document.documentElement.dataset[COOKIE_PREFERENCES_REQUEST]
      setIsPrivacyDialogOpen(true)
    }
    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, open)
    if (document.documentElement.dataset[COOKIE_PREFERENCES_REQUEST] === "true") open()
    return () => window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, open)
  }, [setIsPrivacyDialogOpen])
  return null
}

/**
 * c15t consent manager (ported from the Next.js `app/consent-manager.tsx`).
 *
 * Same options as before: offline mode, necessary + marketing categories,
 * cookie banner disabled, preferences dialog mounted. Rendered as its own
 * island, so it no longer wraps the page.
 */
export function ConsentManager() {
  return (
    <ConsentManagerProvider
      options={{
        mode: "offline",
        consentCategories: ["necessary", "marketing"],
      }}
    >
      {/* Cookie banner disabled per request */}
      {/* <CookieBanner /> */}
      <CookiePreferencesListener />
      <ConsentManagerDialog />
    </ConsentManagerProvider>
  )
}
