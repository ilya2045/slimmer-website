export default function BottomCTA() {
  return (
    <section style={{ backgroundColor: "#130E09" }} className="pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-6">

        {/* Main CTA block */}
        <div
          className="sr rounded-3xl px-8 py-20 flex flex-col items-center text-center gap-8 relative overflow-hidden"
          style={{
            backgroundColor: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(217,151,128,0.12) 0%, transparent 70%)",
            }}
          />

          <span
            className="relative text-[11px] font-semibold tracking-[0.14em] uppercase"
            style={{ color: "#D99780" }}
          >
            Start your transformation
          </span>

          <h2
            className="relative leading-tight tracking-tight"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              color: "#F5EDE4",
              letterSpacing: "-0.025em",
              maxWidth: "520px",
            }}
          >
            Your best self is{" "}
            <em style={{ fontStyle: "italic", color: "#D99780" }}>28 days away.</em>
          </h2>

          <p
            className="relative max-w-sm leading-relaxed"
            style={{ fontSize: "1.0625rem", color: "#6B4A40" }}
          >
            Take the quiz to get your personalised plan, or download and start today.
          </p>

          <div className="relative flex flex-col sm:flex-row gap-3">
            <a
              href="#quiz"
              className="btn-press quiz-outline-btn inline-flex items-center justify-center gap-2 font-semibold px-7 py-4 rounded-2xl text-sm"
              style={{
                border: "1.5px solid rgba(217,151,128,0.5)",
                color: "#EDB896",
                backgroundColor: "transparent",
              }}
            >
              Take the quiz
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            <a
              href="#"
              className="btn-press inline-flex items-center justify-center gap-2.5 font-semibold px-7 py-4 rounded-2xl text-sm"
              style={{ backgroundColor: "#D99780", color: "#fff" }}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Download on App Store
            </a>
          </div>
        </div>

        {/* Footer strip */}
        <div
          className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <span
            className="text-lg font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-playfair)", color: "#F5EDE4", letterSpacing: "-0.02em" }}
          >
            slimmer
          </span>

          <div className="flex flex-wrap justify-center gap-6 text-xs">
            <a href="/terms" className="footer-link">Terms of Service</a>
            <a href="/privacy" className="footer-link">Privacy Policy</a>
            <a href="mailto:support@slimmer.app" className="footer-link">support@slimmer.app</a>
          </div>

          <p className="text-xs" style={{ color: "#2E1E16" }}>
            © {new Date().getFullYear()} Slimmer Ltd.
          </p>
        </div>
      </div>
    </section>
  );
}
