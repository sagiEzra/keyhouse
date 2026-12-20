// Thin wrapper around Meta Pixel so pages never touch window.fbq directly.

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || ""

type Fbq = (...args: unknown[]) => void
declare global {
  interface Window {
    fbq?: Fbq
  }
}

/** Respect an explicit "reject advertising cookies" choice from the cookie banner. */
export function hasAdvertisingOptOut(): boolean {
  if (typeof window === "undefined") return false
  try {
    const saved = JSON.parse(localStorage.getItem("cookieConsent") || "null")
    return !!saved && saved.consentGiven === true && saved.advertising === false
  } catch {
    return false
  }
}

export function pageView() {
  window.fbq?.("track", "PageView")
}

export function trackLead(params?: Record<string, unknown>) {
  window.fbq?.("track", "Lead", params)
}

// One-shot flag so the thanks page fires Lead only after a real submission,
// not on refreshes / direct visits (which would inflate campaign conversions).
const LEAD_FLAG = "kh_sell_lead_submitted"

export function markLeadSubmitted() {
  try {
    sessionStorage.setItem(LEAD_FLAG, "1")
  } catch {
    /* ignore */
  }
}

export function consumeLeadSubmitted(): boolean {
  try {
    const had = sessionStorage.getItem(LEAD_FLAG) === "1"
    sessionStorage.removeItem(LEAD_FLAG)
    return had
  } catch {
    return false
  }
}
