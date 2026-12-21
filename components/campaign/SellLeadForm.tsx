import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/router"
import { AnimatePresence, motion } from "framer-motion"
import LuxuryCard from "@/components/ui/luxury-card"
import {
  BLOCKED_MESSAGE,
  CONSENT_LINE,
  SELL_QUESTIONS,
  normalizeIsraeliMobile,
  sanitizePhoneInput,
  type SellLeadAnswers,
  type UtmParams,
  type ValidationErrors,
  validate,
  visibleSteps,
} from "@/lib/campaign/sell-lead"
import { captureUtm } from "@/lib/campaign/utm"
import { markLeadSubmitted } from "@/lib/meta-pixel"
import WhatsAppButton from "./WhatsAppButton"
import { LEAD_FORM_ID, CHAMPAGNE_BUTTON } from "./CampaignChrome"

const NAVY = "rgba(25,39,74,0.97)"
const GOLD = "#c79d2a"

const inputStyle: React.CSSProperties = {
  borderColor: "rgba(25,39,74,0.15)",
  backgroundColor: "rgba(255,255,255,0.95)",
  color: NAVY,
  boxShadow: "0 8px 20px rgba(25,39,74,0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
}

const reveal = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: "auto" },
  exit: { opacity: 0, height: 0 },
  transition: { duration: 0.4, ease: "easeOut" as const },
}

function ChoiceGroup<T extends string>({
  name,
  label,
  index,
  options,
  value,
  onChange,
  error,
}: {
  name: string
  label: string
  index: number
  options: readonly T[]
  value?: T
  onChange: (v: T) => void
  error?: string
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="mb-3 flex items-center gap-3 text-xl font-bold" style={{ color: NAVY }}>
        <span
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-base"
          style={{ background: "linear-gradient(135deg, rgba(199,157,42,0.15) 0%, rgba(255,255,255,0.9) 100%)", border: "2px solid rgba(199,157,42,0.4)" }}
        >
          {index}
        </span>
        {label}
      </legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {options.map((opt) => {
          const selected = value === opt
          return (
            <label
              key={opt}
              className={`flex min-h-[56px] cursor-pointer items-center justify-center rounded-2xl border px-4 py-3 text-center text-lg font-medium transition-all duration-300 ${selected ? "scale-[1.02]" : "hover:scale-[1.01]"}`}
              style={{
                borderColor: selected ? GOLD : "rgba(25,39,74,0.15)",
                background: selected ? "linear-gradient(135deg, rgba(25,39,74,0.97) 0%, #2d4a8e 100%)" : "rgba(255,255,255,0.95)",
                color: selected ? "#ffffff" : NAVY,
                boxShadow: selected
                  ? "0 10px 25px rgba(25,39,74,0.25), 0 0 0 2px rgba(199,157,42,0.35), inset 0 1px 0 rgba(255,255,255,0.15)"
                  : "0 6px 16px rgba(25,39,74,0.06), inset 0 1px 0 rgba(255,255,255,0.6)",
              }}
            >
              <input type="radio" name={name} value={opt} checked={selected} onChange={() => onChange(opt)} className="sr-only" />
              {opt}
            </label>
          )
        })}
      </div>
      {error && <p className="text-base font-medium text-red-600">{error}</p>}
    </fieldset>
  )
}

export default function SellLeadForm() {
  const router = useRouter()
  const utmRef = useRef<UtmParams>({})
  // Synchronous lock: state updates are async, so two quick taps could both pass a `status` check
  const lockRef = useRef(false)
  const [answers, setAnswers] = useState<SellLeadAnswers>({ fullName: "", phone: "" })
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle")

  useEffect(() => {
    utmRef.current = captureUtm()
  }, [])

  const steps = visibleSteps(answers)
  const set = <K extends keyof SellLeadAnswers>(k: K, v: SellLeadAnswers[K]) => {
    setAnswers((a) => ({ ...a, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Defensive: the submit button isn't rendered when blocked, but Enter-key submits could still land here
    if (steps.blocked || lockRef.current) return
    const v = validate(answers)
    setErrors(v)
    if (Object.keys(v).length) return

    lockRef.current = true
    setStatus("sending")
    try {
      const res = await fetch("/api/sell-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: answers.fullName.trim(),
          phone: normalizeIsraeliMobile(answers.phone),
          owns: answers.ownership,
          timeline: answers.timeline,
          listed: answers.listingStatus,
          property_details: answers.details?.trim() || undefined,
          ...utmRef.current,
          page_url: window.location.href,
        }),
      })
      // Only a confirmed { ok: true } counts as success - anything else must NOT reach the thanks page / Lead event
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.ok) throw new Error(String(res.status))
      markLeadSubmitted()
      // Lock intentionally stays on: the user is leaving for the thanks page
      await router.push("/sell-thanks")
    } catch {
      // Unlock only on failure, so the user can retry
      lockRef.current = false
      setStatus("error")
    }
  }

  return (
    <LuxuryCard className="p-6 sm:p-8 lg:p-12" hoverable={false}>
      <form onSubmit={onSubmit} noValidate className="space-y-8">
        <ChoiceGroup
          name="ownership"
          index={1}
          label={SELL_QUESTIONS.ownership.label}
          options={SELL_QUESTIONS.ownership.options}
          value={answers.ownership}
          onChange={(v) => set("ownership", v)}
          error={errors.ownership}
        />

        <AnimatePresence initial={false}>
          {steps.timeline && (
            <motion.div key="timeline" {...reveal} className="overflow-hidden">
              <ChoiceGroup
                name="timeline"
                index={2}
                label={SELL_QUESTIONS.timeline.label}
                options={SELL_QUESTIONS.timeline.options}
                value={answers.timeline}
                onChange={(v) => set("timeline", v)}
                error={errors.timeline}
              />
            </motion.div>
          )}

          {steps.listingStatus && (
            <motion.div key="listing" {...reveal} className="overflow-hidden">
              <ChoiceGroup
                name="listingStatus"
                index={3}
                label={SELL_QUESTIONS.listingStatus.label}
                options={SELL_QUESTIONS.listingStatus.options}
                value={answers.listingStatus}
                onChange={(v) => set("listingStatus", v)}
                error={errors.listingStatus}
              />
            </motion.div>
          )}

          {steps.contact && (
            <motion.div key="contact" {...reveal} className="overflow-hidden">
              <div className="grid gap-5 p-1 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-2 block text-lg font-bold" style={{ color: NAVY }}>
                    שם מלא
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    value={answers.fullName}
                    onChange={(e) => set("fullName", e.target.value)}
                    className="w-full rounded-2xl border px-6 py-4 text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#c79d2a]/50"
                    style={inputStyle}
                    aria-invalid={!!errors.fullName}
                  />
                  {errors.fullName && <p className="mt-2 text-base font-medium text-red-600">{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-lg font-bold" style={{ color: NAVY }}>
                    טלפון
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    value={answers.phone}
                    onChange={(e) => set("phone", sanitizePhoneInput(e.target.value))}
                    maxLength={13}
                    placeholder="05XXXXXXXX"
                    className="w-full rounded-2xl border px-6 py-4 text-right text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#c79d2a]/50"
                    style={inputStyle}
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && <p className="mt-2 text-base font-medium text-red-600">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="details" className="mb-2 block text-lg font-bold" style={{ color: NAVY }}>
                    פרטים נוספים על הנכס <span className="text-base font-normal" style={{ color: "rgba(25,39,74,0.6)" }}>(לא חובה)</span>
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={3}
                    maxLength={1000}
                    value={answers.details ?? ""}
                    onChange={(e) => set("details", e.target.value)}
                    placeholder='לדוגמה: דירת 4 חדרים עם מרפסת, 90 מ"ר, קומה 3, בשכונת שחמון'
                    className="w-full resize-none rounded-2xl border px-6 py-4 text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#c79d2a]/50"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="mt-8 text-center">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full rounded-2xl px-8 py-5 text-xl font-bold transition-all duration-300 hover:scale-[1.02] disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-[320px]"
                  style={CHAMPAGNE_BUTTON}
                >
                  {status === "sending" ? "שולח..." : "שליחה"}
                </button>
                <p className="mt-4 text-lg" style={{ color: "rgba(25,39,74,0.75)" }}>
                  רותם חוזרת אליך אישית תוך 24 שעות
                </p>
                <p className="mt-2 text-sm" style={{ color: "rgba(25,39,74,0.6)" }}>
                  {CONSENT_LINE}
                </p>
                {status === "error" && (
                  <div
                    className="mt-6 rounded-2xl border-r-4 p-5 text-right"
                    style={{ backgroundColor: "rgba(239,68,68,0.05)", borderColor: "#ef4444", boxShadow: "0 8px 20px rgba(239,68,68,0.1)" }}
                  >
                    <p className="text-lg font-medium" style={{ color: NAVY }}>
                      הפרטים לא נשלחו - משהו השתבש בצד שלנו. אפשר לפנות לרותם ישירות בוואטסאפ:
                    </p>
                    <WhatsAppButton className="mt-4 w-full" />
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {steps.blocked && (
            <motion.div key="blocked" {...reveal} className="overflow-hidden">
              <div
                className="rounded-2xl border-r-4 p-6"
                role="status"
                style={{ backgroundColor: "rgba(199,157,42,0.06)", borderColor: GOLD, boxShadow: "0 8px 20px rgba(199,157,42,0.12)" }}
              >
                <p className="text-xl font-medium leading-relaxed" style={{ color: NAVY }}>
                  {BLOCKED_MESSAGE}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </LuxuryCard>
  )
}

export { LEAD_FORM_ID }
