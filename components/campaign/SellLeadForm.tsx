import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/router"
import { AnimatePresence, motion } from "framer-motion"
import LuxuryCard from "@/components/ui/luxury-card"
import {
  BLOCKED_MESSAGE,
  SELL_QUESTIONS,
  type SellLeadAnswers,
  type UtmParams,
  type ValidationErrors,
  validate,
  visibleSteps,
} from "@/lib/campaign/sell-lead"
import { captureUtm } from "@/lib/campaign/utm"
import { markLeadSubmitted } from "@/lib/meta-pixel"
import { FaWhatsapp } from "react-icons/fa"
import { businessStaticData } from "@/config"
import { LEAD_FORM_ID } from "./CampaignChrome"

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
    if (steps.blocked || status === "sending") return
    const v = validate(answers)
    setErrors(v)
    if (Object.keys(v).length) return

    setStatus("sending")
    try {
      const res = await fetch("/api/sell-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ownership: answers.ownership,
          timeline: answers.timeline,
          listing_status: answers.listingStatus,
          full_name: answers.fullName,
          phone: answers.phone,
          ...utmRef.current,
          page_url: window.location.href,
          referrer: document.referrer || undefined,
        }),
      })
      // Only a confirmed { ok: true } counts as success - anything else must NOT reach the thanks page / Lead event
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.ok) throw new Error(String(res.status))
      markLeadSubmitted()
      await router.push("/thanks-sell")
    } catch {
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
                    onChange={(e) => set("phone", e.target.value)}
                    className="w-full rounded-2xl border px-6 py-4 text-right text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#c79d2a]/50"
                    style={inputStyle}
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && <p className="mt-2 text-base font-medium text-red-600">{errors.phone}</p>}
                </div>
              </div>

              <div className="mt-8 text-center">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full rounded-2xl px-8 py-5 text-xl font-bold text-white transition-all duration-300 hover:scale-[1.02] disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-[320px]"
                  style={{
                    background: "linear-gradient(135deg, #c79d2a 0%, rgba(199,157,42,0.85) 100%)",
                    boxShadow: "0 15px 35px rgba(199,157,42,0.35), 0 5px 15px rgba(25,39,74,0.15), inset 0 1px 0 rgba(255,255,255,0.3)",
                  }}
                >
                  {status === "sending" ? "שולח..." : "שליחה"}
                </button>
                <p className="mt-4 text-lg" style={{ color: "rgba(25,39,74,0.75)" }}>
                  רותם חוזרת אליך אישית תוך 24 שעות
                </p>
                {status === "error" && (
                  <div
                    className="mt-6 rounded-2xl border-r-4 p-5 text-right"
                    style={{ backgroundColor: "rgba(239,68,68,0.05)", borderColor: "#ef4444", boxShadow: "0 8px 20px rgba(239,68,68,0.1)" }}
                  >
                    <p className="text-lg font-medium" style={{ color: NAVY }}>
                      הפרטים לא נשלחו - משהו השתבש בצד שלנו. אפשר לפנות לרותם ישירות בוואטסאפ:
                    </p>
                    <a
                      href={`${businessStaticData.rotemPhone.whatsappLink}?text=${encodeURIComponent(
                        `שלום רותם, ניסיתי להשאיר פרטים באתר לגבי מכירת נכס. שמי ${answers.fullName.trim()}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-3 rounded-2xl px-6 py-3 text-lg font-bold text-white transition-all duration-300 hover:scale-[1.02]"
                      style={{ background: "#25d366", boxShadow: "0 10px 25px rgba(37,211,102,0.35), inset 0 1px 0 rgba(255,255,255,0.25)" }}
                    >
                      <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
                      שליחת הודעה בוואטסאפ
                    </a>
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
