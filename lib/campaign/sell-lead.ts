// Seller-campaign lead form: questions, gating rules and payload shape.
// Wording MUST stay identical to the Meta lead form + Make automation (per campaign spec) -
// Make scenarios route on these exact strings, so don't "fix" phrasing here without telling the campaign owner.

export const OWNERSHIP_OPTIONS = ["כן", "בבעלות משותפת", "לא"] as const
export const TIMELINE_OPTIONS = ["בחודשים הקרובים", "במהלך 2027", "רק בודק/ת מחירים"] as const
export const LISTING_OPTIONS = ["לא, עוד לא התחלתי", "כן, לבד", "כן, דרך מתווך"] as const

export type Ownership = (typeof OWNERSHIP_OPTIONS)[number]
export type Timeline = (typeof TIMELINE_OPTIONS)[number]
export type ListingStatus = (typeof LISTING_OPTIONS)[number]

export const SELL_QUESTIONS = {
  ownership: { label: "הנכס בבעלותך?", options: OWNERSHIP_OPTIONS },
  timeline: { label: "מתי את/ה מתכנן/ת למכור?", options: TIMELINE_OPTIONS },
  listingStatus: { label: "הדירה מפורסמת כרגע למכירה?", options: LISTING_OPTIONS },
} as const

export const CONSENT_LINE = "בשליחה אני מאשר/ת שרותם תחזור אליי בטלפון או בוואטסאפ"

export const BLOCKED_MESSAGE = "כרגע אנחנו מלווים בעלי נכסים שמתכננים למכור בקרוב. כשתהיו מוכנים - נשמח לעזור 🙂"

export interface SellLeadAnswers {
  ownership?: Ownership
  timeline?: Timeline
  listingStatus?: ListingStatus
  fullName: string
  phone: string
  /** Optional free text about the property */
  details?: string
}

export interface UtmParams {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_content?: string
}

/** Exact JSON shape the Make scenario expects (field names from Eli). Values = the chosen button text. */
export interface SellLeadPayload extends UtmParams {
  full_name: string
  phone: string
  owns: Ownership
  timeline: Timeline
  listed: ListingStatus
  /** Optional free text. Not in Eli's original field list - must be mapped in Make to be used. */
  property_details?: string
  page_url?: string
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

/** Keeps only digits, plus a single leading "+" (for +972). Used as the input's onChange filter. */
export function sanitizePhoneInput(raw: string): string {
  const plus = raw.trimStart().startsWith("+") ? "+" : ""
  return plus + raw.replace(/\D/g, "")
}

/** Israeli mobile only: 05XXXXXXXX (10 digits), or +9725XXXXXXXX. Returns the local 05 form, or null. */
export function normalizeIsraeliMobile(raw: string): string | null {
  const v = sanitizePhoneInput(raw)
  if (/^05\d{8}$/.test(v)) return v
  if (/^\+9725\d{8}$/.test(v)) return "0" + v.slice(4)
  return null
}

export type ValidationErrors = Partial<Record<keyof SellLeadAnswers, string>>

export function validate(a: SellLeadAnswers): ValidationErrors {
  const errors: ValidationErrors = {}
  if (!a.ownership) errors.ownership = "נא לבחור תשובה"
  if (!a.timeline) errors.timeline = "נא לבחור תשובה"
  if (!a.listingStatus) errors.listingStatus = "נא לבחור תשובה"
  if (a.fullName.trim().length < 2) errors.fullName = "נא להזין שם מלא"
  if (!normalizeIsraeliMobile(a.phone)) errors.phone = "נא להזין מספר נייד תקין (10 ספרות, מתחיל ב-05)"
  return errors
}

const includes = <T extends readonly string[]>(list: T, v: unknown): v is T[number] =>
  typeof v === "string" && (list as readonly string[]).includes(v)

/** Server-side guard: rejects malformed or disqualified payloads before they reach Make. */
export function parsePayload(body: unknown): SellLeadPayload | null {
  if (!body || typeof body !== "object") return null
  const b = body as Record<string, unknown>
  if (!includes(OWNERSHIP_OPTIONS, b.owns)) return null
  if (!includes(TIMELINE_OPTIONS, b.timeline)) return null
  if (!includes(LISTING_OPTIONS, b.listed)) return null
  if (isBlocked({ ownership: b.owns, timeline: b.timeline })) return null
  if (typeof b.full_name !== "string" || b.full_name.trim().length < 2) return null
  const phone = typeof b.phone === "string" ? normalizeIsraeliMobile(b.phone) : null
  if (!phone) return null

  const str = (v: unknown) => (typeof v === "string" && v.length <= 500 ? v : undefined)
  return {
    full_name: b.full_name.trim(),
    phone,
    owns: b.owns,
    timeline: b.timeline,
    listed: b.listed,
    property_details: typeof b.property_details === "string" && b.property_details.trim() ? b.property_details.trim().slice(0, 1000) : undefined,
    utm_source: str(b.utm_source),
    utm_medium: str(b.utm_medium),
    utm_campaign: str(b.utm_campaign),
    utm_content: str(b.utm_content),
    page_url: str(b.page_url),
  }
}
