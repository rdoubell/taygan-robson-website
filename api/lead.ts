export const config = { runtime: "edge" }

// Forwards a free-call request to one Google Apps Script webhook, which adds the
// sheet row and emails Taygan. Meta leads post to the same webhook (source: "meta").
export default async function handler(request: Request) {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 })

  const url = process.env.LEAD_WEBHOOK_URL
  const secret = process.env.LEAD_WEBHOOK_SECRET
  if (!url || !secret) return new Response("Not configured", { status: 500 })

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return new Response("Bad request", { status: 400 })
  }

  // Honeypot: bots fill the hidden field. Pretend success.
  if (body.company) return Response.json({ ok: true })

  const s = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max)
  const lead = {
    secret,
    source: "website",
    firstName: s(body.firstName, 60),
    lastName: s(body.lastName, 60),
    phone: s(body.phone, 25),
    email: s(body.email, 120),
    note: s(body.note, 500),
  }
  if (!lead.firstName || !lead.lastName || lead.phone.replace(/\D/g, "").length < 7) {
    return new Response("Missing details", { status: 400 })
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
    redirect: "follow",
  })
  // Apps Script answers 200 even on failure, so read its own ok flag.
  const reply = await res.json().catch(() => null)
  if (!res.ok || !reply?.ok) return new Response("Upstream error", { status: 502 })
  return Response.json({ ok: true })
}
