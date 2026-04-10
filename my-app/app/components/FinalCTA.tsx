export default function FinalCTA() {
  return (
    <section id="download" className="py-28 bg-dark-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-dark-700 border border-peach-400/20 rounded-[2.5rem] px-10 py-20 flex flex-col items-center text-center gap-7 relative overflow-hidden">
          {/* Decorative glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-peach-500/10 rounded-full blur-[80px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-peach-400/8 rounded-full blur-[80px] -translate-x-1/3 translate-y-1/3 pointer-events-none" />

          <span className="relative text-xs font-medium tracking-widest uppercase text-peach-400">
            Your ritual starts today
          </span>

          <h2
            className="relative text-4xl sm:text-5xl font-semibold text-warm-100 leading-tight max-w-xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            You deserve to feel
            <br />
            <em style={{ fontStyle: "italic" }} className="text-peach-400">
              beautiful.
            </em>
          </h2>

          <p className="relative text-warm-400 text-lg leading-relaxed max-w-md">
            Join 50,000+ women who've started their Slimmer journey. Download free
            and begin your first routine in under 2 minutes.
          </p>

          <a
            href="#"
            className="btn-press relative inline-flex items-center gap-3 bg-peach-400 text-dark-900 font-semibold px-9 py-4 rounded-2xl hover:bg-peach-300 transition-colors duration-150"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            Download on the App Store
          </a>

          <p className="relative text-warm-500 text-xs">
            Free to download · 7-day trial · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
