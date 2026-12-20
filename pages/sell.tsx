import SEOHead from "@/components/seo/SEOHead"
import { CampaignHeader, CampaignFooter, StickyLeadBar, LEAD_FORM_ID } from "@/components/campaign/CampaignChrome"
import SellLeadForm from "@/components/campaign/SellLeadForm"
import SectionHeader from "@/components/ui/section-header"
import LuxuryBackground from "@/components/ui/luxury-background"
import StatsSection from "@/components/common/stats-section"
import {
  SellHero,
  SellHowItWorks,
  SellMarketData,
  SellServices,
  SellMistakes,
  SellTestimonials,
  SellFAQ,
} from "@/components/campaign/SellSections"

/**
 * Paid-traffic (Meta) landing page for sellers. Single path: watch → convinced → leave details.
 * Rendered without the global Header/Footer (see CAMPAIGN_ROUTES in _app.tsx). /selling stays as-is.
 */
export default function SellCampaignPage() {
  return (
    <>
      <SEOHead
        title="מוכרים דירה באילת? פגישת תכנון מכירה ללא עלות | קי האוס"
        description="פגישת תכנון מכירה ללא עלות עם רותם קהלון: תמחור על בסיס עסקאות אמת באילת, שיווק מקצועי וליווי עד מסירת המפתחות."
        canonical="/sell"
        noindex
        nofollow
      />

      <CampaignHeader />

      <main id="main-content" dir="rtl" className="min-h-screen bg-white">
        <SellHero />
        {/* Same component + numbers as /selling, moved up right after the hero */}
        <StatsSection
          title="למה למכור איתנו?"
          description="המספרים מדברים בעד עצמם - אנחנו מביאים תוצאות, לא הבטחות"
          stats={[
            { value: 87, label: "מהנכסים נמכרים במחיר היעד או מעליו ! על ידי הערכת שוק ותמחור אסטרטגי", type: "precentage" },
            { value: 45, label: "יום בממוצע מתחילת השיווק - להצעה הראשונה" },
            { value: 98, label: "לקוחות מרוצים חוזרים והמלצות אישיות", type: "precentage" },
            { value: 86, label: "מעסקאות המכירה בבלעדיות מלאה", type: "precentage" },
          ]}
        />
        <SellHowItWorks />
        <SellMarketData />
        <SellServices />
        <SellMistakes />
        <SellTestimonials />
        <SellFAQ />

        <LuxuryBackground variant="light" className="py-20 lg:py-28">
          {/* scroll-mt so the smooth-scroll target isn't flush against the top edge */}
          <div id={LEAD_FORM_ID} className="container relative z-10 mx-auto max-w-4xl scroll-mt-6 px-5">
            <SectionHeader title="3 שאלות קצרות, ורותם חוזרת אליך אישית" titleSize="medium" className="mb-10" />
            <SellLeadForm />
          </div>
        </LuxuryBackground>
      </main>

      <CampaignFooter />
      <StickyLeadBar />
    </>
  )
}
