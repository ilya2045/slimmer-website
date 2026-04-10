const stats = [
  {
    value: "115+",
    label: "Workouts completed",
    sub: "per user on average",
    highlight: true,
  },
  {
    value: "60K+",
    label: "Sessions done",
    sub: "by our community",
    highlight: false,
  },
  {
    value: "28",
    label: "Days to results",
    sub: "with 10 min / day",
    highlight: false,
  },
  {
    value: "4.9★",
    label: "App Store rating",
    sub: "2,400+ verified reviews",
    highlight: false,
  },
];

export default function Stats() {
  return (
    <section className="py-24" style={{ backgroundColor: "#130E09" }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="sr mb-14 max-w-lg">
          <span
            className="text-[11px] font-semibold tracking-[0.14em] uppercase"
            style={{ color: "#D99780" }}
          >
            The numbers
          </span>
          <h2
            className="mt-3 leading-tight"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2rem, 4.5vw, 3rem)",
              color: "#F5EDE4",
              letterSpacing: "-0.025em",
            }}
          >
            We deliver{" "}
            <em style={{ fontStyle: "italic", color: "#D99780" }}>results.</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "#6B4A40" }}>
            Because women who start Slimmer, stick with it.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`sr sr-d${i + 1} rounded-2xl p-6 flex flex-col gap-2`}
              style={{
                backgroundColor: s.highlight ? "rgba(217,151,128,0.1)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${s.highlight ? "rgba(217,151,128,0.22)" : "rgba(255,255,255,0.06)"}`,
              }}
            >
              <span
                className="font-semibold leading-none"
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "clamp(2rem, 4vw, 2.6rem)",
                  color: s.highlight ? "#D99780" : "#F5EDE4",
                  letterSpacing: "-0.03em",
                }}
              >
                {s.value}
              </span>
              <p className="text-sm font-medium leading-snug" style={{ color: "#C4A89A" }}>
                {s.label}
              </p>
              <p className="text-xs" style={{ color: "#4A3228" }}>
                {s.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
