import { businessStaticData } from "@/config"

/** Prefilled WhatsApp text for campaign pages (Eli's wording). */
export const CAMPAIGN_WHATSAPP_MESSAGE = "היי רותם, הגעתי מהדף. יש לי דירה באילת ואני שוקל/ת למכור 🙂"

export function rotemWhatsAppLink(message: string = CAMPAIGN_WHATSAPP_MESSAGE): string {
  return `${businessStaticData.rotemPhone.whatsappLink}?text=${encodeURIComponent(message)}`
}
