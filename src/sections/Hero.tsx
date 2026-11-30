import { useRef, useState } from "react"
import { ArrowRight, ChevronRight } from "lucide-react"
import { useBookingModal } from "../lib/booking-modal-context"

export default function Hero() {
  const { open } = useBookingModal()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  function handlePlay() {
    videoRef.current?.play()
    setPlaying(true)
  }

  return (
    <section id="hero" style={{ background: "#FFFFFF", overflow: "hidden" }}>

      {/* Gold orb blur — decorative background element */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "5%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(900px, 130vw)",
          height: "480px",
          background: "radial-gradient(ellipse at 50% 40%, rgba(199,161,76,0.22) 0%, rgba(199,161,76,0.07) 45%, transparent 68%)",
          filter: "blur(32px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── Hero text block ── */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: "clamp(96px, 13vh, 136px)",
          paddingBottom: "clamp(40px, 5vh, 64px)",
          paddingLeft: "max(16px, env(safe-area-inset-left, 0px))",
          paddingRight: "max(16px, env(safe-area-inset-right, 0px))",
          textAlign: "center",
        }}
      >
        {/* Heading — one line on desktop, two on mobile */}
        <h1
          className="whitespace-normal lg:whitespace-nowrap"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            marginBottom: "1.75rem",
            fontSize: "clamp(2.2rem, 4.5vw, 5rem)",
          }}
        >
          <span style={{ color: "var(--color-navy)" }}>One Consultation.{" "}</span>
          <span style={{ color: "var(--color-gold)" }}>Four Disciplines.</span>
        </h1>

        {/* Subline */}
        <div style={{ maxWidth: "58ch", margin: "0 auto 2.5rem" }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(1.05rem, 1.9vw, 1.35rem)",
              color: "var(--color-navy)",
              lineHeight: 1.3,
              marginBottom: "0.5rem",
            }}
          >
            Sports Injuries &amp; Return to Performance
          </p>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "11px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              marginBottom: "0.9rem",
            }}
          >
            Rehabilitation · Performance · Nutrition
          </p>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)",
              color: "rgba(27,42,74,0.78)",
              lineHeight: 1.65,
            }}
          >
            Assessed together in one online session with Taygan directly, followed by a written
            report and plan, backed by a multidisciplinary team.
          </p>
        </div>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "2rem",
          }}
        >
          <a
            href="/#pricing"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 700,
              padding: "0.9rem 1.9rem",
              background: "var(--color-navy)",
              color: "#FFFFFF",
              borderRadius: "var(--radius-pill)",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              transition: "opacity 0.2s ease",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.85")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
          >
            View Pricing <ChevronRight size={13} />
          </a>

          <button
            onClick={open}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 700,
              padding: "0.9rem 1.9rem",
              background: "transparent",
              color: "var(--color-navy)",
              border: "1.5px solid var(--color-navy)",
              borderRadius: "var(--radius-pill)",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              transition: "background 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "var(--color-navy)"
              el.style.color = "#FFFFFF"
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "transparent"
              el.style.color = "var(--color-navy)"
            }}
          >
            Book a Consultation <ArrowRight size={13} />
          </button>
        </div>

        {/* Eyebrow — below buttons */}
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "10px",
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "var(--color-gold)",
            fontWeight: 700,
          }}
        >
          Online Performance Consulting
        </p>
      </div>

      {/* ── Contained video block ── */}
      <div
        style={{
          paddingLeft: "max(24px, env(safe-area-inset-left, 0px))",
          paddingRight: "max(24px, env(safe-area-inset-right, 0px))",
          paddingBottom: "clamp(48px, 7vh, 96px)",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            borderRadius: "16px",
            overflow: "hidden",
            background: "var(--color-navy)",
            boxShadow: "0 24px 64px rgba(27,42,74,0.18)",
            aspectRatio: "16 / 9",
          }}
        >
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <video
              ref={videoRef}
              controls
              playsInline
              src="/1INC Hero – v4 (ElevenLabs VO) copy.mp4"
              poster="/hero-video-poster.jpg"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }}
            />
            {!playing && (
              <button
                onClick={handlePlay}
                aria-label="Play video"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(8px)",
                  border: "2px solid rgba(255,255,255,0.5)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.2s ease, transform 0.2s ease",
                  pointerEvents: "auto",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = "rgba(199,161,76,0.85)"
                  el.style.border = "2px solid var(--color-gold)"
                  el.style.transform = "translate(-50%, -50%) scale(1.08)"
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = "rgba(255,255,255,0.15)"
                  el.style.border = "2px solid rgba(255,255,255,0.5)"
                  el.style.transform = "translate(-50%, -50%) scale(1)"
                }}
              >
                {/* Play triangle */}
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                  <polygon points="9,5 22,13 9,21" fill="white" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

    </section>
  )
}
