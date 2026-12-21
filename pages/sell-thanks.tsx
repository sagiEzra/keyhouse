import { useEffect } from "react"
import SEOHead from "@/components/seo/SEOHead"
import LuxuryBackground from "@/components/ui/luxury-background"
import { CampaignHeader, CampaignFooter } from "@/components/campaign/CampaignChrome"
import { TestimonialVideoRow } from "@/components/campaign/SellSections"
import WhatsAppButton from "@/components/campaign/WhatsAppButton"
import { consumeLeadSubmitted, trackLead } from "@/lib/meta-pixel"

export default function SellThanksPage() {
  useEffect(() => {
    // Lead fires ONLY here, and only after a real submission (flag set by the form).
    // fbq may not be ready yet on a fast client-side navigation, so retry briefly.
    if (!consumeLeadSubmitted()) return
    let tries = 0
    const fire = () => {
      if (window.fbq) return trackLead()
      if (++tries < 20) setTimeout(fire, 250)
    }
    fire()
  }, [])

  return (
    <>
      <SEOHead title="תודה! | קי האוס אילת" description="קיבלנו את הפרטים שלך. רותם חוזרת אליך תוך 24 שעות." canonical="/sell-thanks" noindex nofollow />

      <CampaignHeader />

      <main id="main-content" dir="rtl">
        <LuxuryBackground variant="hero" className="flex min-h-[45vh] items-center justify-center px-5 pt-28">
          <div className="relative z-10 text-center">
            <h1
              className="mb-4 font-serif text-5xl font-extrabold text-white md:text-6xl lg:text-7xl"
              style={{ textShadow: "0 4px 20px rgba(0,0,0,0.3), 0 2px 10px rgba(199,157,42,0.2)" }}
            >
              קיבלנו!
            </h1>
            <p className="text-2xl leading-relaxed md:text-3xl" style={{ color: "rgba(255,255,255,0.95)" }}>
              רותם חוזרת אליך תוך 24 שעות
            </p>
          </div>
        </LuxuryBackground>

        <LuxuryBackground variant="light" className="py-16 lg:py-24">
          <div className="container relative z-10 mx-auto px-5">
            <p className="mb-8 text-center font-serif text-3xl font-bold md:text-4xl" style={{ color: "rgba(25,39,74,0.97)" }}>
              בינתיים - הנה מה שלקוחות מספרים
            </p>
            <TestimonialVideoRow />

            <div className="mt-14 text-center">
              <p className="mb-5 text-xl leading-relaxed" style={{ color: "rgba(25,39,74,0.85)" }}>
                רוצים לדבר כבר עכשיו?
              </p>
              <WhatsAppButton className="w-full sm:w-auto" />
            </div>
          </div>
        </LuxuryBackground>
      </main>

      <CampaignFooter />
    </>
  )
}
