import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

export const LEAD_FORM_ID = "lead-form"

// Softer "champagne" gold for campaign CTAs and highlights - the flat brand gold (#c79d2a)
// looked heavy as a large button fill and as text on the navy background.
export const CHAMPAGNE_BUTTON: React.CSSProperties = {
  background: "linear-gradient(135deg, #f3e3b6 0%, #e0c27e 45%, #c9a35a 100%)",
  color: "rgba(25,39,74,0.97)",
  border: "1px solid rgba(255,255,255,0.45)",
  boxShadow: "0 14px 32px rgba(201,163,90,0.28), 0 4px 12px rgba(25,39,74,0.12), inset 0 1px 0 rgba(255,255,255,0.6)",
}

export const CHAMPAGNE_TEXT: React.CSSProperties = {
  backgroundImage: "linear-gradient(90deg, #f7ead0 0%, #e6cc8f 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
}

export function scrollToLeadForm() {
  document.getElementById(LEAD_FORM_ID)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

/** Logo only, deliberately not a link - campaign pages have a single path (spec: no nav, no exits). */
export function CampaignHeader() {
  return (
    <header
      className="absolute inset-x-0 top-0 z-50 flex justify-center pt-4"
      style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 100%)" }}
    >
      {/* White frame: the navy logo is nearly invisible directly on the dark hero */}
      <div
        className="rounded-2xl bg-gradient-to-br from-white/95 to-white/80 p-2 backdrop-blur-xl"
        style={{ boxShadow: "0 8px 25px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.6)" }}
      >
        <img src="/images/keyLogo.png" alt="KeyHouse - קי האוס אילת" className="h-11 md:h-12" />
      </div>
    </header>
  )
}

/** Minimal legal footer. Privacy link opens in a new tab so the funnel tab stays open. */
export function CampaignFooter() {
  return (
    <footer
      className="px-6 pb-28 pt-10 text-center text-base md:pb-10"
      style={{ background: "linear-gradient(135deg, rgba(25,39,74,0.97) 0%, #1a2756 100%)", color: "rgba(255,255,255,0.75)" }}
    >
      <p>© {new Date().getFullYear()} קי האוס אילת · רותם קהלון</p>
      <a href="/privacy" target="_blank" rel="noopener" className="mt-2 inline-block underline underline-offset-4 transition-colors duration-300 hover:text-[#c79d2a]">
        מדיניות פרטיות
      </a>
      <div className="mt-5">
        {/* Opens in a new tab so the campaign page stays open behind it */}
        <a
          href="/"
          target="_blank"
          rel="noopener"
          className="inline-block rounded-full border px-5 py-2 text-sm transition-all duration-300 hover:border-[#e0c27e] hover:text-[#e0c27e]"
          style={{ borderColor: "rgba(255,255,255,0.3)" }}
        >
          לאתר קי האוס
        </a>
      </div>
    </footer>
  )
}

/**
 * Mobile-only sticky "leave details" bar (spec: button #2). Hidden while the form itself
 * is on screen so it never covers the fields the user is filling in.
 */
export function StickyLeadBar() {
  const [formVisible, setFormVisible] = useState(false)
  const [scrolledPastHero, setScrolledPastHero] = useState(false)

  useEffect(() => {
    const form = document.getElementById(LEAD_FORM_ID)
    const io = form ? new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.05 }) : null
    if (form && io) io.observe(form)
    const onScroll = () => setScrolledPastHero(window.scrollY > 400)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      io?.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  const show = scrolledPastHero && !formVisible

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-[990] p-3 md:hidden"
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.96) 35%)",
            paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
          }}
        >
          <button
            type="button"
            onClick={scrollToLeadForm}
            className="w-[calc(100%-80px)] rounded-2xl px-6 py-4 text-lg font-bold text-white"
            style={{
              // The floating WhatsApp button sits at the physical bottom-right; leave it room
              marginRight: 80,
              background: "linear-gradient(135deg, rgba(25,39,74,0.97) 0%, #2d4a8e 100%)",
              border: "1px solid rgba(199,157,42,0.4)",
              boxShadow: "0 15px 35px rgba(25,39,74,0.3), 0 5px 15px rgba(25,39,74,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            לתיאום פגישה ללא עלות
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
