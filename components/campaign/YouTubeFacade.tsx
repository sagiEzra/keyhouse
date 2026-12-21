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
            className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur-md transition-all duration-500 group-hover:scale-110 md:h-16 md:w-16"
            style={{
              // Frosted glass: still clearly "playable" but doesn't cover the speaker's face like the big gold disc did
              background: "rgba(25,39,74,0.45)",
              border: "1px solid rgba(255,255,255,0.55)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3)",
            }}
          >
            {/* Play glyph is visually LTR; nudge right so it looks centered */}
            <FaPlay className="h-4 w-4 translate-x-[2px] text-white md:h-5 md:w-5" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  )
}
