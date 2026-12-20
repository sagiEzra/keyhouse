import type { UtmParams } from "./sell-lead"

const KEYS: (keyof UtmParams)[] = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"]
const STORAGE_KEY = "kh_utm"

/**
 * Reads UTM params from the current URL and persists them for the session.
 * Persisting matters because in-app browsers (FB/IG) sometimes reload the page
 * or the user scrolls back after a hash change - we don't want to lose attribution.
 */
export function captureUtm(): UtmParams {
  if (typeof window === "undefined") return {}
  const fromUrl: UtmParams = {}
  const params = new URLSearchParams(window.location.search)
  for (const k of KEYS) {
    const v = params.get(k)
    if (v) fromUrl[k] = v
  }

  let stored: UtmParams = {}
  try {
    stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}")
  } catch {
    /* storage may be blocked in some in-app browsers */
  }

  // Fresh URL params win: a new ad click should override an older one.
  const merged = Object.keys(fromUrl).length ? fromUrl : stored
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
  } catch {
    /* ignore */
  }
  return merged
}
