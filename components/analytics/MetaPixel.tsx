import Script from "next/script"
import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import { META_PIXEL_ID, hasAdvertisingOptOut, pageView } from "@/lib/meta-pixel"

/**
 * Meta Pixel for the campaign pages only (mounted conditionally in _app). Base code fires the first PageView;
 * client-side route changes fire subsequent ones. Lead is fired only from /sell-thanks.
 */
export default function MetaPixel() {
  const router = useRouter()
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    setEnabled(!!META_PIXEL_ID && !hasAdvertisingOptOut())
  }, [])

  useEffect(() => {
    if (!enabled) return
    router.events.on("routeChangeComplete", pageView)
    return () => router.events.off("routeChangeComplete", pageView)
  }, [enabled, router.events])

  if (!META_PIXEL_ID) return null

  return (
    <>
      {/* Rendered server-side regardless of `enabled`: it only matters when JS is off, and then no effect ever runs */}
      <noscript>
        <img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
      </noscript>
      {enabled && (
      <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
      </Script>
      )}
    </>
  )
}
