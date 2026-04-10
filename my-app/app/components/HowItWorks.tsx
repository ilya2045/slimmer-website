const steps = [
  {
    number: "01",
    icon: "📋",
    title: "Answer 3 questions",
    description: "Tell us your goals, your schedule, and your biggest concern. Takes under a minute.",
  },
  {
    number: "02",
    icon: "✨",
    title: "Get your plan",
    description: "We build a 28-day personalised program combining face yoga, lymphatic drainage, and pilates.",
  },
  {
    number: "03",
    icon: "🌿",
    title: "Follow daily sessions",
    description: "Open the app each day. Short, guided routines that fit any schedule — and actually work.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-28 bg-dark-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-medium tracking-widest uppercase text-peach-400">
            Simple by design
          </span>
          <h2
            className="mt-3 text-4xl font-semibold text-warm-100 leading-snug"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Three steps to a better you
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connector */}
          <div className="hidden md:block absolute top-9 left-[calc(16.66%+16px)] right-[calc(16.66%+16px)] h-px bg-gradient-to-r from-peach-500/40 via-peach-400/20 to-peach-500/40" />

          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-dark-700 border border-warm-600/20 rounded-3xl p-7 flex flex-col gap-5 relative hover-lift"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-peach-400/15 border border-peach-400/25 flex items-center justify-center text-lg">
                  {step.icon}
                </div>
                <span className="text-xs font-semibold text-peach-400/60 tracking-widest">
                  {step.number}
                </span>
              </div>
              <div>
                <h3
                  className="text-lg font-semibold text-warm-100 mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-warm-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
