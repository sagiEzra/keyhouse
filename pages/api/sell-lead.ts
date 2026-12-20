import type { NextApiRequest, NextApiResponse } from "next"
import { parsePayload } from "@/lib/campaign/sell-lead"

// Proxy to the Make webhook instead of posting from the browser:
// keeps the webhook URL out of the client bundle (no spam on it) and avoids
// CORS quirks in the Facebook/Instagram in-app browsers.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return res.status(405).json({ ok: false })
  }

  const payload = parsePayload(req.body)
  if (!payload) return res.status(400).json({ ok: false, error: "invalid" })

  const webhook = process.env.MAKE_SELL_WEBHOOK_URL
  if (!webhook) {
    // Fail loudly in every environment: a silent "success" would send users to the
    // thanks page (and fire Lead) while the lead is actually dropped.
    console.error("[sell-lead] MAKE_SELL_WEBHOOK_URL is not set - lead NOT forwarded")
    return res.status(503).json({ ok: false, error: "not_configured" })
  }

  try {
    const r = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    if (!r.ok) {
      console.error("[sell-lead] Make responded", r.status, await r.text().catch(() => ""))
      return res.status(502).json({ ok: false, error: "upstream" })
    }
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error("[sell-lead] forward failed", err)
    return res.status(502).json({ ok: false, error: "upstream" })
  }
}
