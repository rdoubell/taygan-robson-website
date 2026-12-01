import Navbar from "../sections/Navbar"
import Footer from "../sections/Footer"
import SEOMeta from "../components/SEOMeta"

const sections: { title: string; body: string[] }[] = [
  {
    title: "Who we are",
    body: [
      "1INC Consulting, led by Taygan Robson, provides online sports injury, performance and nutrition consultations. We are the responsible party for the personal information described here. Contact: hello@1inc.co.za.",
    ],
  },
  {
    title: "What we collect",
    body: [
      "When you request a free 10-minute call, on this website or through a form on Instagram or Facebook: your name, surname, phone number, email address (if you give one) and a short note about what you are looking for.",
      "When you book a consultation: the details you give in our booking and intake forms, which may include health and training information. We ask only for what the consultation needs.",
      "When you visit this website: basic usage data collected through the Meta Pixel and similar tools, such as the pages you view and whether you start a booking.",
    ],
  },
  {
    title: "Why we use it",
    body: [
      "To contact you about your free call or consultation, to deliver the consultation, to improve our service, and to measure whether our advertising works. We do not sell your information.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "Only the service providers we need to run the service: Google (to store requests and send us notifications), Appointment Guru (bookings), Meta (the forms and advertising on Instagram and Facebook) and our website host. They process your information on our behalf.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "Free call requests that do not lead to a consultation are deleted within 12 months. Client records are kept for as long as the law and professional practice require.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Under the Protection of Personal Information Act (POPIA) you can ask to see, correct or delete your information, and object to our use of it. Email hello@1inc.co.za. If you are unhappy with our response, you can complain to the Information Regulator at inforeg.org.za.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <SEOMeta
        title="Privacy Policy — 1INC Consulting"
        description="How 1INC Consulting collects, uses and protects your personal information."
        canonical="/privacy"
      />
      <div className="grain">
        <Navbar />
        <div className="pt-36 pb-10 text-center" style={{ background: "var(--color-navy)" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#FFFFFF", fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
            Privacy policy
          </h1>
        </div>
        <main className="mx-auto px-6 py-14" style={{ maxWidth: "760px", background: "var(--color-cream)" }}>
          {sections.map((s) => (
            <section key={s.title} style={{ marginBottom: "2rem" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--color-navy)", fontSize: "1.15rem", marginBottom: "0.6rem" }}>
                {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p} style={{ fontFamily: "var(--font-body)", color: "rgba(27,42,74,0.85)", lineHeight: 1.7, marginBottom: "0.75rem" }}>
                  {p}
                </p>
              ))}
            </section>
          ))}
          <p style={{ fontFamily: "var(--font-body)", color: "rgba(27,42,74,0.55)", fontSize: "0.85rem" }}>Last updated 1 December 2026.</p>
        </main>
        <Footer />
      </div>
    </>
  )
}
