import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FaBullseye, FaChartLine, FaShieldAlt, FaStar, FaChevronDown, FaCheck } from "react-icons/fa"
import LuxuryBackground from "@/components/ui/luxury-background"
import LuxuryCard from "@/components/ui/luxury-card"
import SectionHeader from "@/components/ui/section-header"
import YouTubeFacade from "./YouTubeFacade"
import { scrollToLeadForm, CHAMPAGNE_BUTTON, CHAMPAGNE_TEXT } from "./CampaignChrome"
import { PROMO_VIDEO_YOUTUBE_ID } from "@/components/common/promo-video-section"

const NAVY = "rgba(25,39,74,0.97)"
const NAVY_85 = "rgba(25,39,74,0.85)"
const GOLD = "#c79d2a"

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.8, ease: "easeOut" as const },
}

function GoldCTA({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={scrollToLeadForm}
      className={`group relative w-full rounded-2xl px-5 py-5 sm:px-8 text-lg font-bold transition-all duration-500 hover:scale-[1.02] sm:w-auto md:text-xl ${className}`}
      style={CHAMPAGNE_BUTTON}
    >
      <span
        className="pointer-events-none absolute -inset-2 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "rgba(224,194,126,0.35)", filter: "blur(18px)" }}
      />
      <span className="relative">{children}</span>
    </button>
  )
}

/* ─── 1. Hero ───────────────────────────────────────────────────────────── */
export function SellHero() {
  return (
    <section
      className="relative overflow-hidden pb-16 pt-24 md:pt-28"
      style={{ background: "linear-gradient(135deg, rgba(25,39,74,0.97) 0%, #1a2756 35%, #2d4a8e 65%, rgba(35,52,94,0.95) 100%)" }}
    >
      <div className="container relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* No entrance animation on the H1: it's the LCP element on mobile */}
        <h1
          className="mb-4 font-serif text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl"
          style={{ textShadow: "0 4px 20px rgba(0,0,0,0.3), 0 2px 10px rgba(199,157,42,0.2)" }}
        >
          מוכרים דירה באילת? קודם תוכנית מכירה, אחר כך פרסום
        </h1>
        <p className="mb-8 max-w-3xl text-xl leading-relaxed md:text-2xl" style={{ color: "rgba(255,255,255,0.92)" }}>
          עם ליווי אישי, אסטרטגיית שיווק חכמה - ותוצאות שמדברות בעד עצמן
        </p>

        <div className="w-full rounded-3xl bg-white/95 p-2 sm:p-3" style={{ boxShadow: "0 25px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(199,157,42,0.3)" }}>
          <YouTubeFacade videoId={PROMO_VIDEO_YOUTUBE_ID} title="רותם קהלון - קי האוס אילת" />
        </div>

        <GoldCTA className="mt-8">
          לתיאום פגישת תכנון מכירה
          <br />
          ללא עלות
        </GoldCTA>
      </div>
    </section>
  )
}

/* ─── 3. How it works ───────────────────────────────────────────────────── */
const STEPS = [
  { title: "פגישת תכנון ללא עלות", text: "נפגשים, מכירים את הנכס ואת המטרות שלך, ובונים יחד תוכנית מכירה." },
  { title: "אסטרטגיית תמחור ושיווק", text: "תמחור על בסיס עסקאות אמת באילת, צילום מקצועי וחשיפה לקונים הנכונים." },
  { title: "ליווי עד מסירת מפתחות", text: "משא ומתן וליווי מקצועי ושקוף - עד שהמפתחות עוברים ידיים." },
]

export function SellHowItWorks() {
  return (
    <LuxuryBackground variant="light" className="py-20 lg:py-28">
      <div className="container relative z-10 mx-auto px-5">
        <SectionHeader title="איך זה עובד" subtitle="3 צעדים פשוטים - מהשיחה הראשונה ועד החתימה" className="mb-14" />
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <motion.div key={s.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.15 }}>
              <LuxuryCard className="h-full p-8">
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl font-serif text-2xl font-bold text-white"
                  style={{ background: "linear-gradient(135deg, rgba(25,39,74,0.97) 0%, #2d4a8e 100%)", boxShadow: "0 10px 25px rgba(25,39,74,0.25), inset 0 1px 0 rgba(255,255,255,0.15)" }}
                >
                  {i + 1}
                </div>
                <h3 className="mb-3 font-serif text-2xl font-bold" style={{ color: NAVY }}>
                  {s.title}
                </h3>
                <p className="text-lg leading-relaxed" style={{ color: NAVY_85 }}>
                  {s.text}
                </p>
              </LuxuryCard>
            </motion.div>
          ))}
        </div>
      </div>
    </LuxuryBackground>
  )
}

/* ─── 4. Market data (content supplied by campaign team; refresh quarterly) ─ */
const MARKET_FACTS = [
  { big: "ירידה של 29% בעסקאות", text: "מספר העסקאות באילת ירד בכ-29% בשנה האחרונה: 353 עסקאות במחצית הראשונה של 2026, לעומת 497 בתקופה המקבילה." },
  { big: "רק 8% במחיר המבוקש", text: "רק כ-8% מהדירות בישראל נמכרות במחיר שהמוכר ביקש. הפער הממוצע בין מחיר הפרסום למחיר הסגירה: כ-5%." },
  { big: "4 מכל 5 - יד שנייה", text: "4 מכל 5 עסקאות באילת הן דירות יד שנייה - הדירה שלך מתחרה בעשרות דירות דומות באותו טווח מחירים." },
]

export function SellMarketData() {
  return (
    <section
      className="relative overflow-hidden px-5 py-20 lg:py-28"
      style={{ background: "linear-gradient(135deg, rgba(25,39,74,0.97) 0%, #1a2756 35%, #2d4a8e 65%, rgba(35,52,94,0.95) 100%)" }}
    >
      <div className="container relative z-10 mx-auto max-w-6xl">
        <motion.h2 {...fadeUp} className="mb-4 text-center font-serif text-4xl font-bold text-white md:text-5xl lg:text-6xl">
          מה באמת קורה בשוק באילת - במספרים
        </motion.h2>
        <div className="mx-auto mb-14 h-1.5 w-28 rounded-full" style={{ background: `linear-gradient(90deg, ${GOLD} 0%, rgba(199,157,42,0.3) 50%, ${GOLD} 100%)` }} />

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {MARKET_FACTS.map((f, i) => (
            <motion.div
              key={f.big}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.15 }}
              className="rounded-3xl p-8 backdrop-blur-xl"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)",
                border: "1px solid rgba(199,157,42,0.3)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
            >
              {/* Sans-serif + light champagne reads cleaner on navy than serif in saturated gold */}
              <div className="mb-3 text-2xl font-bold leading-snug md:text-3xl" style={CHAMPAGNE_TEXT}>
                {f.big}
              </div>
              <div className="mb-4 h-0.5 w-12 rounded-full" style={{ background: "linear-gradient(90deg, #e6cc8f 0%, transparent 100%)" }} />
              <p className="text-lg leading-relaxed text-white/90">{f.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.p {...fadeUp} className="mx-auto mt-12 max-w-3xl text-center text-xl font-medium leading-relaxed text-white md:text-2xl">
          בשוק כזה, תמחור נכון הוא ההבדל בין דירה שנמכרת תוך 45 יום לדירה שיושבת שנה. לכן ההערכה שלנו מבוססת רק על עסקאות שנסגרו בפועל באילת.
        </motion.p>
        <p className="mt-8 text-center text-sm text-white/60">על פי נתוני רשות המסים ומדלן, נכון לדצמבר 2026</p>
      </div>
    </section>
  )
}

/* ─── 5. Existing services, shortened ───────────────────────────────────── */
const SERVICES = [
  {
    icon: FaBullseye,
    title: "שיווק מדויק שמבדל את הנכס שלך",
    text: "אסטרטגיית שיווק מותאמת אישית שמביאה את הקונים הנכונים.",
    bullets: ["צילום מקצועי שמדגיש את יתרונות הנכס", "טקסטים שיווקיים שמושכים תשומת לב", "פרסום ממוקד בפלטפורמות הנכונות"],
  },
  {
    icon: FaChartLine,
    title: "תמחור שממקסם רווחים",
    text: "מעל עשור בשוק הנדל״ן באילת - יודעים לתמחר כדי למקסם רווח ולמכור מהר.",
    bullets: ["ניתוח השוק המקומי", "השוואה לעסקאות שנסגרו לאחרונה", "הערכת היתרונות הייחודיים של הנכס"],
  },
  {
    icon: FaShieldAlt,
    title: "ליווי מלא לאורך כל הדרך",
    text: "מהרגע הראשון ועד החתימה ומסירת המפתחות - האינטרסים שלך מוגנים.",
    bullets: ["ניהול משא ומתן מקצועי", "טיפול בניירת, בבירוקרטיה ובמיסוי", "עבודה עם עורכי דין מנוסים"],
  },
]

export function SellServices() {
  return (
    <LuxuryBackground variant="light" className="py-20 lg:py-28">
      <div className="container relative z-10 mx-auto px-5">
        <SectionHeader title="מה מקבלים איתנו" className="mb-14" />
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3 md:gap-8">
          {SERVICES.map(({ icon: Icon, ...s }, i) => (
            <motion.div key={s.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.15 }}>
              <LuxuryCard className="h-full p-8">
                <div
                  className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg transition-all duration-500 group-hover:rotate-6 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, rgba(199,157,42,0.1) 0%, rgba(255,255,255,0.9) 100%)",
                    border: "2px solid rgba(199,157,42,0.3)",
                    boxShadow: "0 8px 25px rgba(199,157,42,0.2)",
                  }}
                >
                  <Icon className="h-7 w-7" style={{ color: NAVY }} />
                </div>
                <h3 className="mb-3 font-serif text-2xl font-bold" style={{ color: NAVY }}>
                  {s.title}
                </h3>
                <p className="mb-5 text-lg leading-relaxed" style={{ color: NAVY_85 }}>
                  {s.text}
                </p>
                <ul className="space-y-3">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-lg" style={{ color: NAVY }}>
                      <FaCheck className="mt-1.5 h-4 w-4 flex-shrink-0" style={{ color: GOLD }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </LuxuryCard>
            </motion.div>
          ))}
        </div>
      </div>
    </LuxuryBackground>
  )
}

/* ─── 6. Five mistakes (content supplied by campaign team) ──────────────── */
const MISTAKES = [
  { title: "תמחור לפי רגש (או לפי האינטרנט).", text: "דירה שנכנסת לשוק יקרה מדי \"נשרפת\": הקונים הרצינים מדלגים, וההצעות שמגיעות אחר כך נמוכות יותר." },
  { title: "לפרסם לבד ולנהל משא ומתן לבד.", text: "קונים מזהים לחץ - ומי שעומד מולם לבד משאיר עשרות אלפי שקלים על השולחן." },
  { title: "לחכות \"עד שנמצא לאן לעבור\".", text: "אפשר לסנכרן: מכירה וקנייה במקביל, עם לוח זמנים אחד - בלי להישאר באוויר." },
  { title: "להתעלם ממה שהשוק אומר.", text: "כשיש הצעה קרובה למחיר השוק, המתנה ל\"עוד 100 אלף\" שלא קיים עולה חודשים של המתנה - ולפעמים מחיר סופי נמוך יותר." },
  { title: "צילום ופרסום חובבניים.", text: "הרושם הראשון נקבע בתמונות. דירה שמוצגת נכון מקבלת יותר ביקורים - ויותר הצעות." },
]

export function SellMistakes() {
  return (
    <section className="relative bg-white px-5 py-20 lg:py-28">
      <div className="container mx-auto max-w-4xl">
        <SectionHeader title="5 הטעויות שגורמות לדירות באילת לשבת חודשים בשוק" titleSize="medium" className="mb-12" />
        <ol className="space-y-5">
          {MISTAKES.map((m, i) => (
            <motion.li
              key={m.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="flex items-start gap-4 rounded-3xl border-r-4 bg-gradient-to-l from-white via-gray-50 to-white p-6"
              style={{ borderColor: GOLD, boxShadow: "0 10px 30px rgba(25,39,74,0.08), inset 0 1px 0 rgba(255,255,255,0.7)" }}
            >
              <span className="font-serif text-3xl font-bold leading-none" style={{ color: GOLD }}>
                {i + 1}
              </span>
              <p className="text-lg leading-relaxed" style={{ color: NAVY_85 }}>
                <strong style={{ color: NAVY }}>{m.title}</strong> {m.text}
              </p>
            </motion.li>
          ))}
        </ol>
        <motion.div {...fadeUp} className="mt-12 text-center">
          <p className="mb-6 font-serif text-2xl font-bold md:text-3xl" style={{ color: NAVY }}>
            את כל הטעויות האלה אפשר למנוע בפגישת תכנון אחת - ללא עלות.
          </p>
          <GoldCTA>לתיאום פגישת תכנון - ללא עלות</GoldCTA>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── 7. Testimonials (written from home page + client videos) ─────────── */
// Selling-related testimonials taken verbatim from components/home/testimonials-carousel.tsx
const WRITTEN = [
  {
    name: "איגור דורנב ויעל טל",
    text: "רותם מלווה אותנו מזה מספר שנים בניהול נכסינו. בזכותה, תהליך שלרוב מרתיע, מורכב ומעורר כאב ראש לא קטן, הופך לרגוע, ברור ובטוח. רותם הפגינה בקיאות, מקצועיות ונחישות, לצד רגישות, זמינות והתחשבות בצרכינו. כל אלה תרמו למכירת נכס תוך פרק זמן קצר, ולשביעות רצונם של שני הצדדים.",
  },
  { name: "משפחת כהן", text: "רותם ליוותה אותנו במכירת הדירה במקצועיות, סבלנות ואכפתיות. תמיד הייתה זמינה לכל שאלה ודאגה שהכל יתבצע בצורה חלקה. ממליצים עליה בחום!" },
  { name: "אורית לוי", text: "רותם ליוותה אותנו במכירת הנכס במקצועיות רבה, עם המון סבלנות והבנה. תמיד הייתה זמינה ונתנה מענה מהיר לכל שאלה. ממליצה עליה מכל הלב!" },
  { name: "מרינה ש.", text: "רותם נתנה לנו שירות יוצא דופן במכירת הדירה. תמיד הייתה זמינה, מקצועית ואכפתית. ממליצים עליה בחום!" },
]

// YouTube Shorts from components/home/videos-carousel.tsx
export const TESTIMONIAL_VIDEOS = [
  { id: "Prr3mX1hHO8", title: "המלצת לקוח - עבר כל כך נקי וחלק" },
  { id: "35SMArYLrvo", title: "המלצת לקוח - השירות היה מא' ועד ת'" },
  { id: "KSvreJ8I5Ag", title: "המלצת לקוח - רותם דואגת לפרטים הקטנים" },
]

/** Shared by /sell and /sell-thanks. Horizontal snap-scroll on mobile, grid on desktop. */
export function TestimonialVideoRow({ className = "" }: { className?: string }) {
  return (
    <div className={`-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-auto md:grid md:max-w-4xl md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 ${className}`}>
      {TESTIMONIAL_VIDEOS.map((v) => (
        <div key={v.id} className="w-[65%] flex-shrink-0 snap-center rounded-3xl bg-white p-2 sm:w-[45%] md:w-auto" style={{ boxShadow: "0 20px 40px rgba(25,39,74,0.12), 0 0 0 1px rgba(25,39,74,0.06)" }}>
          <YouTubeFacade videoId={v.id} title={v.title} orientation="portrait" />
        </div>
      ))}
    </div>
  )
}

export function SellTestimonials() {
  return (
    <LuxuryBackground variant="light" className="py-20 lg:py-28">
      <div className="container relative z-10 mx-auto px-5">
        <SectionHeader title="מה אומרים מוכרים שעבדו איתנו" className="mb-14" />

        <TestimonialVideoRow className="mb-14" />

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 md:gap-8">
          {WRITTEN.map((t, i) => (
            <motion.div key={t.name} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
              <LuxuryCard className="h-full p-8">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <FaStar key={s} className="h-4 w-4" style={{ color: GOLD }} />
                  ))}
                </div>
                <p className="mb-5 text-lg leading-relaxed" style={{ color: NAVY }}>
                  <span className="text-2xl" style={{ color: GOLD }}>"</span>
                  {t.text}
                  <span className="text-2xl" style={{ color: GOLD }}>"</span>
                </p>
                <p className="text-lg font-bold" style={{ color: NAVY }}>
                  - {t.name}
                </p>
              </LuxuryCard>
            </motion.div>
          ))}
        </div>
      </div>
    </LuxuryBackground>
  )
}

/* ─── 8. FAQ ────────────────────────────────────────────────────────────── */
// NOTE: the campaign spec only listed the questions - these answers are drafts and need Rotem's approval.
const FAQ = [
  {
    q: "כמה זה עולה?",
    a: "פגישת התכנון ללא עלות וללא התחייבות. דמי התיווך נקבעים מראש, בשקיפות מלאה ובהסכם כתוב - ומשולמים רק כשהנכס נמכר בפועל.",
  },
  {
    q: "למה בלעדיות?",
    a: "בלעדיות מאפשרת לנו להשקיע בנכס שלך באמת - צילום מקצועי, שיווק ממומן ואסטרטגיית מחיר אחת ועקבית. נכס שמפורסם אצל כמה מתווכים במחירים שונים נראה \"תקוע\" לקונים ומחליש את עמדת המיקוח שלך.",
  },
  {
    q: "כמה הדירה שלי באמת שווה?",
    a: "את זה בדיוק נבדוק בפגישת התכנון. ההערכה שלנו מבוססת על עסקאות שנסגרו בפועל באילת - לא על מחירי פרסום באינטרנט - כדי שתצא/י לשוק עם מחיר שמביא הצעות רציניות.",
  },
  {
    q: "מה אם עוד אין לי לאן לעבור?",
    a: "זה מצב נפוץ ואפשר לתכנן אותו. אנחנו מסנכרנים בין המכירה לחיפוש הדירה הבאה, עם לוח זמנים אחד ומועד מסירה שמתאים לך - בלי להישאר באוויר.",
  },
]

export function SellFAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="relative bg-white px-5 py-20 lg:py-28">
      <div className="container mx-auto max-w-3xl">
        <SectionHeader title="שאלות נפוצות" titleSize="medium" className="mb-12" />
        <div className="space-y-4">
          {FAQ.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-3xl border transition-all duration-300"
                style={{
                  borderColor: isOpen ? "rgba(199,157,42,0.4)" : "rgba(25,39,74,0.1)",
                  background: "linear-gradient(135deg, rgba(255,255,255,0.98) 0%, #fafafa 50%, rgba(199,157,42,0.02) 100%)",
                  boxShadow: "0 10px 30px rgba(25,39,74,0.06), inset 0 1px 0 rgba(255,255,255,0.7)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-6 text-right text-xl font-bold transition-colors duration-300 hover:text-[#c79d2a]"
                  style={{ color: NAVY }}
                >
                  {item.q}
                  <FaChevronDown className={`h-4 w-4 flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} style={{ color: GOLD }} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
                      <p className="px-6 pb-6 text-lg leading-relaxed" style={{ color: NAVY_85 }}>
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
