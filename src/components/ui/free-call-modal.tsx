import { useState, type FormEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"
import { useBookingModal } from "../../lib/booking-modal-context"

const field: React.CSSProperties = {
  width: "100%",
  padding: "0.75rem 0.9rem",
  border: "1px solid rgba(27,42,74,0.2)",
  borderRadius: "var(--radius-md)",
  fontFamily: "var(--font-body)",
  fontSize: "1rem",
  color: "var(--color-navy)",
  background: "#FFFFFF",
}
const label: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "10px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  fontWeight: 700,
  color: "var(--color-navy)",
  display: "block",
  marginBottom: "0.35rem",
}

export default function FreeCallModal() {
  const { isFreeCallOpen, closeFreeCall } = useBookingModal()
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle")

  function close() {
    closeFreeCall()
    setStatus("idle")
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      ;(window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "Lead")
      setStatus("done")
    } catch {
      setStatus("error")
    }
  }

  return (
    <AnimatePresence>
      {isFreeCallOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: "rgba(10,14,26,0.72)" }}
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="relative w-full"
            style={{ maxWidth: "480px", maxHeight: "92vh", overflowY: "auto", background: "var(--color-cream)", borderRadius: "var(--radius-lg)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4" style={{ background: "var(--color-navy)", padding: "1.5rem 1.75rem" }}>
              <div>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold)", fontWeight: 600, marginBottom: "0.5rem" }}>
                  Free · By phone · 10 minutes
                </p>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.3rem", lineHeight: 1.3, color: "#FFFFFF" }}>
                  Request your free call.
                </h3>
              </div>
              <button onClick={close} aria-label="Close" style={{ color: "rgba(255,255,255,0.7)" }}>
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: "1.5rem 1.75rem 1.75rem" }}>
              {status === "done" ? (
                <p style={{ fontFamily: "var(--font-body)", color: "var(--color-navy)", fontSize: "1.05rem", lineHeight: 1.6 }}>
                  Thank you. Taygan will be in contact to arrange your free 10-minute call.
                </p>
              ) : (
                <form onSubmit={submit} style={{ display: "grid", gap: "1rem" }}>
                  <p style={{ fontFamily: "var(--font-body)", color: "rgba(27,42,74,0.78)", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>
                    Leave your details and Taygan will be in contact to arrange a time. No fee, no commitment.
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                    <div>
                      <label style={label} htmlFor="fc-first">Name</label>
                      <input id="fc-first" name="firstName" required maxLength={60} autoComplete="given-name" style={field} />
                    </div>
                    <div>
                      <label style={label} htmlFor="fc-last">Surname</label>
                      <input id="fc-last" name="lastName" required maxLength={60} autoComplete="family-name" style={field} />
                    </div>
                  </div>
                  <div>
                    <label style={label} htmlFor="fc-phone">Phone number</label>
                    <input id="fc-phone" name="phone" type="tel" required minLength={7} maxLength={25} autoComplete="tel" style={field} />
                  </div>
                  <div>
                    <label style={label} htmlFor="fc-email">Email (optional)</label>
                    <input id="fc-email" name="email" type="email" maxLength={120} autoComplete="email" style={field} />
                  </div>
                  <div>
                    <label style={label} htmlFor="fc-note">What are you looking for help with?</label>
                    <textarea id="fc-note" name="note" rows={3} maxLength={500} style={{ ...field, resize: "vertical" }} />
                  </div>
                  <input name="company" tabIndex={-1} autoComplete="off" aria-hidden style={{ position: "absolute", left: "-9999px" }} />
                  {status === "error" && (
                    <p role="alert" style={{ color: "#A32D2D", fontSize: "0.9rem", margin: 0 }}>
                      That didn't send. Try again, or email hello@1inc.co.za.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-premium"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "11px",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      padding: "0.95rem 1.9rem",
                      background: "var(--color-navy)",
                      color: "#FFFFFF",
                      borderRadius: "var(--radius-pill)",
                      cursor: "pointer",
                      opacity: status === "sending" ? 0.6 : 1,
                    }}
                  >
                    {status === "sending" ? "Sending…" : "Request my free call"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
