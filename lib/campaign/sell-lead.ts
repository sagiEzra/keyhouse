// Seller-campaign lead form: questions, gating rules and payload shape.
// Wording MUST stay identical to the Meta lead form + Make automation (per campaign spec) -
// Make scenarios route on these exact strings, so don't "fix" phrasing here without telling the campaign owner.

export const OWNERSHIP_OPTIONS = ["כן", "בבעלות משותפת", "לא"] as const
export const TIMELINE_OPTIONS = ["בחודשים הקרובים", "במהלך 2026", "רק בודק/ת מחירים"] as const
export const LISTING_OPTIONS = ["לא, עוד לא התחלתי", "כן, לבד", "כן, דרך מתווך"] as const

export type Ownership = (typeof OWNERSHIP_OPTIONS)[number]
export type Timeline = (typeof TIMELINE_OPTIONS)[number]
export type ListingStatus = (typeof LISTING_OPTIONS)[number]

export const SELL_QUESTIONS = {
  ownership: { label: "הנכס בבעלותך?", options: OWNERSHIP_OPTIONS },
  timeline: { label: "מתי את/ה מתכנן/ת למכור?", options: TIMELINE_OPTIONS },
  listingStatus: { label: "הדירה מפורסמת כרגע למכירה?", options: LISTING_OPTIONS },
} as const

export const BLOCKED_MESSAGE = "כרגע אנחנו מלווים בעלי נכסים שמתכננים למכור בקרוב. כשתהיו מוכנים - נשמח לעזור 🙂"

export interface SellLeadAnswers {
  ownership?: Ownership
  timeline?: Timeline
  listingStatus?: ListingStatus
  fullName: string
  phone: string
}

export interface UtmParams {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_content?: string
  utm_term?: string
  fbclid?: string
}

export interface SellLeadPayload extends UtmParams {
  ownership: Ownership
  timeline: Timeline
  listing_status: ListingStatus
  full_name: string
  phone: string
  page_url?: string
  referrer?: string
  submitted_at: string
}

/** Disqualified leads are never sent to Make and never fire a Lead event. */
export function isBlocked(a: Pick<SellLeadAnswers, "ownership" | "timeline">): boolean {
  return a.ownership === "לא" || a.timeline === "רק בודק/ת מחירים"
}

/**
 * Which steps are visible. Blocking hides every field *after* the blocking answer,
 * so the user can still change that answer and get unblocked.
 */
export function visibleSteps(a: Pick<SellLeadAnswers, "ownership" | "timeline">) {
  const ownershipBlocked = a.ownership === "לא"
  const timelineBlocked = !ownershipBlocked && a.timeline === "רק בודק/ת מחירים"
  return {
    timeline: !ownershipBlocked,
    listingStatus: !ownershipBlocked && !timelineBlocked,
    contact: !ownershipBlocked && !timelineBlocked,
    blocked: ownershipBlocked || timelineBlocked,
  }
}

/** Israeli mobile/landline: 0XXXXXXXX(X) or +972XXXXXXXX(X). Separators are ignored. */
export function isValidIsraeliPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-().]/g, "")
  return /^(?:0\d{8,9}|\+?972\d{8,9})$/.test(digits)
}

export type ValidationErrors = Partial<Record<keyof SellLeadAnswers, string>>

export function validate(a: SellLeadAnswers): ValidationErrors {
  const errors: ValidationErrors = {}
  if (!a.ownership) errors.ownership = "נא לבחור תשובה"
  if (!a.timeline) errors.timeline = "נא לבחור תשובה"
  if (!a.listingStatus) errors.listingStatus = "נא לבחור תשובה"
  if (a.fullName.trim().length < 2) errors.fullName = "נא להזין שם מלא"
  if (!isValidIsraeliPhone(a.phone)) errors.phone = "נא להזין מספר טלפון תקין"
  return errors
}

const includes = <T extends readonly string[]>(list: T, v: unknown): v is T[number] =>
  typeof v === "string" && (list as readonly string[]).includes(v)

/** Server-side guard: rejects malformed or disqualified payloads before they reach Make. */
export function parsePayload(body: unknown): SellLeadPayload | null {
  if (!body || typeof body !== "object") return null
  const b = body as Record<string, unknown>
  if (!includes(OWNERSHIP_OPTIONS, b.ownership)) return null
  if (!includes(TIMELINE_OPTIONS, b.timeline)) return null
  if (!includes(LISTING_OPTIONS, b.listing_status)) return null
  if (isBlocked({ ownership: b.ownership, timeline: b.timeline })) return null
  if (typeof b.full_name !== "string" || b.full_name.trim().length < 2) return null
  if (typeof b.phone !== "string" || !isValidIsraeliPhone(b.phone)) return null

  const str = (v: unknown) => (typeof v === "string" && v.length <= 500 ? v : undefined)
  return {
    ownership: b.ownership,
    timeline: b.timeline,
    listing_status: b.listing_status,
    full_name: b.full_name.trim(),
    phone: b.phone.trim(),
    utm_source: str(b.utm_source),
    utm_medium: str(b.utm_medium),
    utm_campaign: str(b.utm_campaign),
    utm_content: str(b.utm_content),
    utm_term: str(b.utm_term),
    fbclid: str(b.fbclid),
    page_url: str(b.page_url),
    referrer: str(b.referrer),
    submitted_at: new Date().toISOString(),
  }
}
