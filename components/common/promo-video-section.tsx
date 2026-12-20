"use client"

import { motion } from "framer-motion"
import LuxuryBackground from "@/components/ui/luxury-background"
import SectionHeader from "@/components/ui/section-header"

export const PROMO_VIDEO_YOUTUBE_ID = "bwolLiKy9eo"

interface PromoVideoSectionProps {
  title?: string
  subtitle?: string
  className?: string
}

export default function PromoVideoSection({
  title = "מלווים אתכם לעסקה בראש שקט",
  subtitle = "בביטחון, במקצועיות ובשקיפות מלאה",
  className = "py-24 lg:py-32",
}: PromoVideoSectionProps) {
  return (
    <LuxuryBackground variant="light" className={className}>
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader title={title} subtitle={subtitle} className="mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group mx-auto max-w-5xl"
        >
          {/* Glow effect */}
          <div
            className="absolute -inset-6 rounded-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at center, rgba(199,157,42,0.2) 0%, transparent 70%)",
              filter: "blur(30px)",
            }}
          />

          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <div className="relative bg-white p-3 sm:p-4 rounded-3xl">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${PROMO_VIDEO_YOUTUBE_ID}?rel=0&modestbranding=1&playsinline=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  title="וידאו - קי האוס אילת"
                  className="w-full h-full absolute inset-0 border-none"
                  style={{
                    boxShadow: "0 10px 30px rgba(25,39,74,0.15), inset 0 1px 0 rgba(255,255,255,0.3)",
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </LuxuryBackground>
  )
}
