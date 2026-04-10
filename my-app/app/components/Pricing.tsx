const included = [
  "Full 28-day personalised program",
  "Face yoga library (50+ routines)",
  "Lymphatic drainage sessions",
  "Pilates for all levels",
  "AI Coach that adapts to you",
  "Progress tracking & streaks",
  "New content added weekly",
  "Cancel anytime",
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 bg-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-peach-500/6 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-xs font-medium tracking-widest uppercase text-peach-400">
            Simple pricing
          </span>
          <h2
            className="mt-3 text-4xl font-semibold text-warm-100"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            One plan. Everything included.
          </h2>
          <p className="mt-3 text-warm-400 text-sm">Less than a coffee a week.</p>
        </div>

        {/* Pricing card */}
        <div className="bg-dark-700 border border-peach-400/25 rounded-3xl overflow-hidden">
          {/* Top */}
          <div className="bg-gradient-to-br from-peach-500/20 to-dark-700 px-8 pt-8 pb-6 border-b border-warm-600/20">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-medium text-peach-400 tracking-widest uppercase mb-2">
                  Monthly
                </p>
                <div className="flex items-end gap-1.5">
                  <span
                    className="text-5xl font-semibold text-warm-100"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    £12.99
                  </span>
                  <span className="text-warm-400 text-sm mb-2">/ month</span>
                </div>
              </div>
              <div className="bg-peach-400/20 border border-peach-400/30 rounded-xl px-3 py-1.5">
                <p className="text-xs font-semibold text-peach-300">7-day free trial</p>
              </div>
            </div>
          </div>

          {/* Included */}
          <div className="px-8 py-6">
            <p className="text-xs text-warm-500 font-medium uppercase tracking-wider mb-5">
              Everything included
            </p>
            <ul className="flex flex-col gap-3.5">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-warm-300">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                    <circle cx="8" cy="8" r="7" fill="rgba(219,168,130,0.15)" stroke="#DBA882" strokeWidth="1" />
                    <path d="M5 8l2.5 2.5L11 5.5" stroke="#DBA882" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="px-8 pb-8">
            <a
              href="#"
              className="btn-press flex items-center justify-center gap-3 w-full bg-peach-400 text-dark-900 font-semibold py-4 rounded-2xl hover:bg-peach-300 transition-colors duration-150"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Start free trial — App Store
            </a>
            <p className="text-center text-xs text-warm-500 mt-3">
              Cancel anytime. No hidden fees.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
