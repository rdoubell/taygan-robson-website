import { useEffect, useState } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { BookingModalProvider } from "./lib/booking-modal-context"
import { RegionProvider } from "./lib/region-context"
import BookingModal from "./components/ui/booking-modal"
import FreeCallModal from "./components/ui/free-call-modal"
import { useBookingModal } from "./lib/booking-modal-context"
import SEOMeta from "./components/SEOMeta"
import { HomeSchema } from "./components/SchemaOrg"

function StickyBookButton() {
  const { openFreeCall, isOpen, isFreeCallOpen } = useBookingModal()
  const [nearPricing, setNearPricing] = useState(false)
  // Appears quietly once the visitor is about halfway down the page (mobile and desktop)
  const [pastHalf, setPastHalf] = useState(false)

  useEffect(() => {
    const pricing = document.getElementById("pricing")
    if (pricing) {
      const obs = new IntersectionObserver(([e]) => setNearPricing(e.isIntersecting), { threshold: 0.05 })
      obs.observe(pricing)
      return () => obs.disconnect()
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setPastHalf(max > 0 && window.scrollY / max >= 0.5)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (isOpen || isFreeCallOpen || nearPricing || !pastHalf) return null

  return (
    <button
      onClick={openFreeCall}
      className="btn-premium"
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 9999,
        background: "var(--color-gold)",
        color: "var(--color-navy)",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "0.78rem",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        padding: "14px 22px",
        border: "none",
        borderRadius: "var(--radius-pill)",
        cursor: "pointer",
        whiteSpace: "nowrap",
        animation: "stickyIn 0.4s ease both",
      }}
    >
      Book a Free Call
    </button>
  )
}
import Navbar from "./sections/Navbar"
import Hero from "./sections/Hero"
import Services from "./sections/Services"
import Pricing from "./sections/Pricing"
import WhoThisIsFor from "./sections/WhoThisIsFor"
import Journey from "./sections/Journey"
// import TrustedBy from "./sections/TrustedBy" // hidden per request — kept for later re-enable
import Footer from "./sections/Footer"
import FAQ from "./sections/FAQ"
import BlogPage from "./pages/Blog"
import AboutPage from "./pages/About"
import PrivacyPage from "./pages/Privacy"
import BlogPost1 from "./pages/BlogPost1"
import BlogPost2 from "./pages/BlogPost2"
import BlogPost3 from "./pages/BlogPost3"
import BlogPost4 from "./pages/BlogPost4"
import BlogPost5 from "./pages/BlogPost5"
import BlogPost6 from "./pages/BlogPost6"
import BlogPost7 from "./pages/BlogPost7"
import BlogPost8 from "./pages/BlogPost8"
import BlogPost9 from "./pages/BlogPost9"
import BlogPost10 from "./pages/BlogPost10"
import BlogPost11 from "./pages/BlogPost11"
import BlogPost12 from "./pages/BlogPost12"
import BlogPost13 from "./pages/BlogPost13"
import BlogPost14 from "./pages/BlogPost14"
import BlogPost15 from "./pages/BlogPost15"
import BlogPost16 from "./pages/BlogPost16"
import BlogPost17 from "./pages/BlogPost17"
import BlogPost18 from "./pages/BlogPost18"
import BlogPost19 from "./pages/BlogPost19"

function HomePage() {
  // Coming from another page via a link like "/#services" — scroll to that
  // section once the page (and its images) have had a chance to lay out.
  useEffect(() => {
    if (!window.location.hash) return
    const id = window.location.hash.slice(1)
    const t = setTimeout(() => {
      const el = document.getElementById(id)
      if (!el) return
      const NAV_HEIGHT = 68
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT, behavior: "smooth" })
    }, 300)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
    <SEOMeta
      title="1INC Consulting — Sports Performance & Rehabilitation"
      description="Evidence-based online consultations across sports injury, rehabilitation, performance science, and clinical nutrition. Book with Taygan Robson globally."
      canonical="/"
    />
    <HomeSchema />
    <div className="grain">
      <Navbar />
      <main className="pb-20 lg:pb-0">
        {/* Hero — full-bleed photo, transparent navbar sits on top */}
        <Hero />
        {/* Content flows normally below hero */}
        <Journey />
        <Services />
        <WhoThisIsFor />
        <Pricing />
        <FAQ />
        {/* <TrustedBy /> hidden per request — kept for later re-enable */}
      </main>
      <Footer />
    </div>
    </>
  )
}

export default function App() {
  return (
    <RegionProvider>
    <BookingModalProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/tendon-nutrition-collagen-vitamin-c" element={<BlogPost1 />} />
          <Route path="/blog/injuries-in-sport-structure-behind-the-incident" element={<BlogPost2 />} />
          <Route path="/blog/efficiency-factor-decoupling-what-your-data-is-telling-you" element={<BlogPost3 />} />
          <Route path="/blog/hrv-misread-data-right-interpretation-wrong" element={<BlogPost4 />} />
          <Route path="/blog/physiology-based-warmup-why-sequence-matters" element={<BlogPost5 />} />
          <Route path="/blog/carbohydrate-periodisation-fuelling-for-the-work-required" element={<BlogPost6 />} />
          <Route path="/blog/rate-of-force-development-what-maximal-strength-does-not-tell-you" element={<BlogPost7 />} />
          <Route path="/blog/periodisation-fatigue-and-the-architecture-of-athletic-adaptation" element={<BlogPost8 />} />
          <Route path="/blog/injury-to-the-foot-and-ankle" element={<BlogPost9 />} />
          <Route path="/blog/re-evaluating-re-injury-risk-in-sports-rehabilitation" element={<BlogPost10 />} />
          <Route path="/blog/load-tendon-ligament-tissue-engineering-tendinopathy" element={<BlogPost11 />} />
          <Route path="/blog/training-load-injury-illness-ultramarathon-runners" element={<BlogPost12 />} />
          <Route path="/blog/lean-mass-preservation-strength-programming-glp1" element={<BlogPost13 />} />
          <Route path="/blog/semaglutide-field-sport-strength-football" element={<BlogPost14 />} />
          <Route path="/blog/force-not-fatigue-rethinking-strength-work-for-endurance-sport" element={<BlogPost15 />} />
          <Route path="/blog/itb-syndrome-force-asymmetry-case-study" element={<BlogPost16 />} />
          <Route path="/blog/mcl-rehab-glp1-tirzepatide-calorie-deficit" element={<BlogPost17 />} />
          <Route path="/blog/rate-of-force-development-rfd-return-to-sport" element={<BlogPost18 />} />
          <Route path="/blog/protein-requirements-glp1-therapy" element={<BlogPost19 />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Routes>
      </BrowserRouter>
      <BookingModal />
      <FreeCallModal />
      <StickyBookButton />
    </BookingModalProvider>
    </RegionProvider>
  )
}
