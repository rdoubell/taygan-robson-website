import { useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion, useInView } from "framer-motion"
import { ArrowRight, Check, Minus, Plus } from "lucide-react"
import { useBookingModal } from "../lib/booking-modal-context"
import { useRegion } from "../lib/region-context"

const dark: React.CSSProperties = {
  "--fg": "#fff", "--soft": "rgba(255,255,255,0.8)", "--mute": "rgba(255,255,255,0.6)",
  "--accent": "#E3C06B", "--line": "rgba(255,255,255,0.18)",
  background: "var(--color-navy)", borderRadius: "20px", color: "#fff",
  boxShadow: "0 16px 40px rgba(20,33,61,0.25)",
} as React.CSSProperties

const light: React.CSSProperties = {
  "--fg": "#14213D", "--soft": "rgba(20,33,61,0.78)", "--mute": "rgba(20,33,61,0.58)",
  "--accent": "#9A7623", "--line": "rgba(20,33,61,0.12)",
  background: "#fff", borderRadius: "20px", color: "#14213D",
  border: "1px solid rgba(20,33,61,0.1)",
  boxShadow: "0 2px 4px rgba(20,33,61,0.04), 0 14px 34px rgba(20,33,61,0.08)",
} as React.CSSProperties

const kicker: React.CSSProperties = { fontFamily: "var(--font-display)", color: "var(--accent)", fontWeight: 700 }

const priceStyle: React.CSSProperties = { fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--accent)", lineHeight: 1 }

const subtle: React.CSSProperties = { fontFamily: "var(--font-display)", color: "var(--mute)" }

const body: React.CSSProperties = { fontFamily: "var(--font-body)", color: "var(--soft)", fontSize: "0.9rem", lineHeight: 1.65 }

function Checks({ items, cols = 1 }: { items: string[]; cols?: 1 | 2 }) {
  return (
    <ul className={`flex flex-col gap-2.5 ${cols === 2 ? "sm:grid sm:grid-cols-2 sm:gap-x-8" : ""}`}>
      {items.map((f) => (
        <li key={f} className="flex items-start gap-2.5">
          <Check size={13} className="mt-1 flex-shrink-0" style={{ color: "var(--accent)" }} strokeWidth={2.5} />
          <span style={{ fontFamily: "var(--font-body)", color: "var(--soft)", fontSize: "0.85rem", lineHeight: 1.5 }}>{f}</span>
        </li>
      ))}
    </ul>
  )
}

// Click-to-reveal row: keeps cards short until the visitor asks for detail.
function Reveal({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-5 pt-4" style={{ borderTop: "1px solid var(--line)" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left"
        style={{ ...kicker, fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", background: "none", border: 0, cursor: "pointer", padding: 0 }}
      >
        <span>{open ? "Hide details" : label}</span>
        <span
          className="flex items-center justify-center rounded-full"
          style={{ width: 26, height: 26, border: "1px solid var(--accent)" }}
        >
          {open ? <Minus size={13} /> : <Plus size={13} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const PREP = [
  "2 to 3 day food journal",
  "Equipment list plus training routine",
  "Prior exercise or rehab programmes",
  "Medical screening forms, reports or scans",
  "Supplements",
  "Physiotherapy exercises plus reports",
  "Training or wearable data",
  "Goals plus event dates",
  "Short video of the painful movement, if relevant",
]

// ── Main section ───────────────────────────────────────────────
export default function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const { open, openFollowUp, openFreeCall } = useBookingModal()
  const region = useRegion()
  const isIntl = region === "intl"
  const consultPrice = isIntl ? "$320" : "R 2 250"
  const followUpPrice = isIntl ? "$220" : "R 1 250"
  const footerNote = isIntl
    ? "All ongoing programme pricing follows the initial 1INC consultation. $320 all-in."
    : "All ongoing programme pricing follows the initial 1INC consultation. R 2 250 all-in."

  const goldBtn: React.CSSProperties = {
    fontFamily: "var(--font-display)",
    background: "var(--color-gold)",
    color: "#14213D",
    borderRadius: "var(--radius-pill)",
  }

  return (
    <section id="pricing" className="relative section-pad" style={{ background: "#F5F6F9", paddingBottom: 0 }} ref={ref}>

      {/* Section heading */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.05 }}
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "var(--color-navy)",
            lineHeight: 1.1,
          }}
        >
          Transparent pricing.<br className="hidden sm:block" /> Direct access. No guesswork.
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.75, delay: 0.12 }}
        className="relative mx-auto max-w-7xl px-6 lg:px-12 mb-10 flex flex-col gap-5"
      >

        {/* ── Free Call slim banner (always first) ── */}
        <div
          className="flex items-center justify-between gap-4 flex-wrap"
          style={{ background: "var(--color-gold)", borderRadius: "var(--radius-lg)", padding: "0.9rem 1.75rem" }}
        >
          <p style={{ fontFamily: "var(--font-body)", color: "#14213D", fontSize: "0.9rem", fontWeight: 600, margin: 0 }}>
            New clients start with a <strong>free 10-minute call</strong> — no fee, no commitment.
          </p>
          <button
            onClick={openFreeCall}
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase font-bold whitespace-nowrap btn-premium"
            style={{ fontFamily: "var(--font-display)", background: "#14213D", color: "#FFFFFF", borderRadius: "var(--radius-pill)", padding: "0.5rem 1.25rem" }}
          >
            Book Free Call <ArrowRight size={10} />
          </button>
        </div>

        {/* ── 1INC Consultation (featured) ── */}
        <div style={{ ...dark, padding: "clamp(1.5rem, 3.5vw, 2.5rem)" }}>
          <div className="grid lg:grid-cols-[1fr_auto] gap-6 lg:gap-12 items-start">
            <div>
              <h3 className="mb-3" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.4rem, 2.4vw, 2rem)", lineHeight: 1.1 }}>
                1INC Consultation
              </h3>
              <p className="max-w-2xl" style={body}>
                A personal 1INC consultation with Taygan directly — across any or all three disciplines.
                Includes a <strong style={{ color: "var(--fg)" }}>written specialised report</strong> and a clear direction before anything else begins.
              </p>

              <Reveal label="See more">
                <Checks
                  cols={2}
                  items={[
                    "1INC consultation with Taygan directly — across any or all three disciplines",
                    "Training load & history, injury background and rehabilitation analysis",
                    "Nutritional tracking, race fuelling & supplementation assessment",
                    "Performance goals mapped to findings",
                    "Two video-guided RehabGuru programmes: strength plus mobility",
                    "Data-Driven Nutrition Plan tailored to your performance",
                    "Written Specialised Report — findings and recommendations",
                    "Programme direction: Consult — Analysis — Report — Plan — Programme",
                  ]}
                />
                <p className="mt-4 text-[12px]" style={{ ...body, fontSize: "0.75rem", color: "var(--mute)" }}>
                  Delivered via Microsoft Teams · Booked via Appointment Guru.
                </p>
                <div className="mt-5">
                  <p className="mb-2 text-[11px] tracking-[0.12em] uppercase" style={kicker}>How to prepare</p>
                  <p className="mb-3" style={{ ...body, fontSize: "0.82rem" }}>
                    Email <a href="mailto:taygan@1inc.co.za" style={{ color: "var(--accent)" }}>taygan@1inc.co.za</a> at least 48 hours before. I review everything before we meet.
                  </p>
                  <Checks cols={2} items={PREP} />
                </div>
              </Reveal>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-4 lg:min-w-[200px]">
              <div className="lg:text-right">
                <div style={{ ...priceStyle, fontSize: "clamp(2.4rem, 4vw, 3.2rem)" }}>{consultPrice}</div>
                <p className="text-[10px] tracking-[0.2em] uppercase mt-1.5" style={subtle}>Online · 60 Minute Session</p>
              </div>
              <button
                onClick={open}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-[11px] tracking-[0.2em] uppercase font-bold transition-all duration-300 btn-premium"
                style={{ fontFamily: "var(--font-display)", background: "#FFFFFF", color: "var(--color-navy)", borderRadius: "var(--radius-pill)" }}
              >
                Book a 1INC Consultation <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* ── In-person assessments ── */}
        <p className="mt-2 text-[11px] tracking-[0.3em] uppercase font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--color-navy)" }}>
          {isIntl ? "In-person assessment · Global" : "In-person assessments · South Africa"}
        </p>

        <div className={`grid gap-5 items-start ${isIntl ? "" : "lg:grid-cols-2"}`}>

          {/* Listing 1 — SA only */}
          {!isIntl && (
            <div className="flex flex-col" style={{ ...light, padding: "1.9rem" }}>
              <h3 className="mb-3" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.15rem, 1.8vw, 1.5rem)", lineHeight: 1.15 }}>
                Sports Injury &amp; Return-to-Performance Assessment
              </h3>
              <p style={body}>
                An injury-focused assessment with a registered Biokineticist and Taygan Robson. Each interprets your results independently, then both views are combined into one report.
              </p>
              <div className="mt-5">
                <div style={{ ...priceStyle, fontSize: "clamp(1.9rem, 3vw, 2.4rem)" }}>From R 2 250</div>
                <p className="text-[10px] tracking-[0.2em] uppercase mt-1.5" style={subtle}>60–75 Minute Session</p>
              </div>

              <Reveal label="See more">
                <Checks
                  items={[
                    "VALD ForceDecks: force plates measuring your power, balance plus left–right loading asymmetry",
                    "VALD DynaMo: dynamometer measuring isolated muscle strength plus joint range of motion",
                    "Movement screening included",
                    "Sports Injury and Return-to-Performance Report within 7 working days",
                    "Two video-guided exercise programmes on RehabGuru: a strength programme and a mobility programme, targeting exercises from your findings to aid performance in your sport and lessen injury risk",
                  ]}
                />
                <p className="mt-4 text-[11px] tracking-[0.12em] uppercase" style={kicker}>Add-on</p>
                <p className="mt-1" style={{ ...body, fontSize: "0.82rem" }}>
                  Data-Driven Nutrition Plan: a fully guided nutrition plan tailored around your performance.
                </p>
              </Reveal>

              <button
                onClick={open}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[11px] tracking-[0.18em] uppercase font-bold transition-all duration-300 btn-premium"
                style={goldBtn}
              >
                Book an Assessment <ArrowRight size={11} />
              </button>
            </div>
          )}

          {/* Listing 2 — SA & global */}
          <div className="flex flex-col" style={{ ...light, padding: "1.9rem" }}>
            <h3 className="mb-3" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.15rem, 1.8vw, 1.5rem)", lineHeight: 1.15 }}>
              Specialist Neuromuscular Plate Performance Assessment
            </h3>
            <p style={body}>
              A specialist performance assessment with a registered Biokineticist, Taygan Robson and Dr Peter Van der Meulen, Specialist Prosthodontist. You are tested with no plate and with two Neuromuscular plates to find the plate that best optimises your performance: balance, reaction speed, rate of force development (RFD), reactive strength index (RSI) plus lower and upper limb asymmetry.
            </p>
            <div className="mt-5">
              <div style={{ ...priceStyle, fontSize: "clamp(1.9rem, 3vw, 2.4rem)" }}>{isIntl ? "Quoted on request" : "From R 4 750"}</div>
              <p className="text-[10px] tracking-[0.2em] uppercase mt-1.5" style={subtle}>
                75–90 Minute Session · In-house testing, Bryanston
              </p>
              <p className="mt-1 text-[12px]" style={{ ...body, fontSize: "0.78rem", color: "var(--mute)" }}>
                Global testing available: we travel to you, with travel quoted on request.
              </p>
            </div>

            <Reveal label="See more">
              <Checks
                items={[
                  "VALD ForceDecks: force plates measuring your power, reactive strength plus left–right loading asymmetry",
                  "VALD DynaMo: dynamometer measuring isolated muscle strength plus grip",
                  "Reaction lights testing visual-motor reaction speed",
                  "Movement screening included",
                  "Full test battery with no plate and with two Neuromuscular plates",
                  "Neuromuscular plate Performance Report within 7 working days, with your personalised plate recommendations",
                  "Two video-guided exercise programmes on RehabGuru: a strength programme and a mobility programme, built from your results to support your findings with corrective movement and strength work to aid your performance",
                ]}
              />
            </Reveal>

            <button
              onClick={open}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[11px] tracking-[0.18em] uppercase font-bold transition-all duration-300 btn-premium"
              style={goldBtn}
            >
              Book a Plate Assessment <ArrowRight size={11} />
            </button>
          </div>
        </div>

        {/* ── Follow-Up (returning clients) ── */}
        <div style={{ ...light, padding: "1.5rem 1.9rem" }}>
          <div className="grid md:grid-cols-[1fr_auto_auto] gap-5 md:gap-9 items-center">
            <div>
              <h3 className="mb-1" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.35rem", lineHeight: 1.15 }}>Book a Follow-Up</h3>
              <p style={{ ...body, fontSize: "0.85rem" }}>
                A focused re-test to review your progress against your original assessment, with your plan adjusted to your new results. For returning and existing clients only.
              </p>
            </div>
            <div className="md:text-right">
              <div style={{ ...priceStyle, fontSize: "2rem" }}>{followUpPrice}</div>
              <p className="text-[10px] tracking-[0.2em] uppercase mt-1.5" style={subtle}>45 Minute Session</p>
            </div>
            <button
              onClick={openFollowUp}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[11px] tracking-[0.18em] uppercase font-bold transition-all duration-300 btn-premium"
              style={goldBtn}
            >
              Book a Follow-Up <ArrowRight size={11} />
            </button>
          </div>
          <Reveal label="See more">
            <Checks
              items={[
                "In person: re-test of your key VALD findings from your original assessment",
                "Online: progress review of your training, nutrition plus any updated data you send before the session",
                "One focus per session: choose one discipline or area to review",
                "Written progress report within 7 working days",
              ]}
            />
          </Reveal>
        </div>
      </motion.div>

      <div id="contact" className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-[12px] py-6 border-t"
          style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", borderColor: "var(--border)" }}
        >
          {footerNote}{" "}
          Booked via <a href="https://appointmentguru.co/taygan" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-gold)" }}>Appointment Guru</a> · Delivered via Microsoft Teams · Invoice issued post-session, payable within 7 days.
        </motion.p>
      </div>

    </section>
  )
}
