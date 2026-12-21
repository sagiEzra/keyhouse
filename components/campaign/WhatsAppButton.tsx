import { FaWhatsapp } from "react-icons/fa"
import { rotemWhatsAppLink } from "@/lib/campaign/whatsapp"
import { trackContact } from "@/lib/meta-pixel"

/** Inline WhatsApp CTA for campaign pages: Eli's prefilled message + Meta "Contact" event. */
export default function WhatsAppButton({ children = "שליחת הודעה לרותם בוואטסאפ", className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <a
      href={rotemWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackContact}
      className={`inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-lg font-bold text-white transition-all duration-300 hover:scale-[1.02] ${className}`}
      style={{ background: "#25d366", boxShadow: "0 10px 25px rgba(37,211,102,0.35), 0 4px 12px rgba(25,39,74,0.12), inset 0 1px 0 rgba(255,255,255,0.25)" }}
    >
      <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
      {children}
    </a>
  )
}
