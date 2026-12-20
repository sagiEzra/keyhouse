import { useState } from "react"
import { FaPlay } from "react-icons/fa"

interface YouTubeFacadeProps {
  videoId: string
  title: string
  /** "landscape" for the promo video, "portrait" for Shorts testimonials. */
  orientation?: "landscape" | "portrait"
  className?: string
}

/**
 * Cover image + play button; the YouTube iframe loads only on tap.
 * Spec: "cover + play, no autoplay, with subtitles". It's also what keeps mobile
 * load under 3s - a single YouTube iframe costs ~1MB of JS before any interaction.
 */
export default function YouTubeFacade({ videoId, title, orientation = "landscape", className = "" }: YouTubeFacadeProps) {
  const [playing, setPlaying] = useState(false)
  const aspect = orientation === "portrait" ? "aspect-[9/16]" : "aspect-video"
  // hqdefault always exists (maxres doesn't for every upload / Shorts)
  const thumb = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
  // autoplay=1 only after the user's tap; cc_load_policy forces captions on (if the video has them)
  const src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&cc_load_policy=1&cc_lang_pref=iw&hl=iw`

  return (
    <div className={`relative w-full ${aspect} overflow-hidden rounded-2xl bg-black ${className}`}>
      {playing ? (
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-none"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#c79d2a]/60"
          aria-label={`הפעלת הסרטון: ${title}`}
        >
          <img
            src={thumb}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[rgba(25,39,74,0.55)] via-transparent to-transparent" />
          <span
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-500 group-hover:scale-110"
            style={{
              background: "linear-gradient(135deg, #c79d2a 0%, rgba(199,157,42,0.85) 100%)",
              boxShadow: "0 12px 30px rgba(199,157,42,0.45), 0 4px 12px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.4)",
            }}
          >
            {/* Play glyph is visually LTR; nudge right so it looks centered */}
            <FaPlay className="h-7 w-7 translate-x-[2px] text-white" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  )
}
