export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-16 bg-white relative overflow-hidden">
      {/* Subtle warm radial behind the text */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 30% 50%, rgba(217,151,128,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-28 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* ── Copy ── */}
          <div className="flex flex-col gap-8">

            {/* Badge */}
            <div className="animate-fade-up">
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5"
                style={{
                  backgroundColor: "rgba(217,151,128,0.1)",
                  border: "1px solid rgba(217,151,128,0.3)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#D99780" }} />
                <span
                  className="text-xs font-medium tracking-wide"
                  style={{ color: "#BE7D62" }}
                >
                  28-day personalised program
                </span>
              </div>
            </div>

            {/* Headline */}
            <div className="animate-fade-up delay-100">
              <h1
                className="leading-[1.08] tracking-tight"
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "clamp(2.6rem, 5.5vw, 4rem)",
                  color: "#1A0F0A",
                  letterSpacing: "-0.025em",
                }}
              >
                Get the jawline
                <br />
                and body you've
                <br />
                <em style={{ fontStyle: "italic", color: "#D99780" }}>always wanted.</em>
              </h1>
            </div>

            {/* Sub */}
            <p
              className="animate-fade-up delay-200 leading-relaxed max-w-md"
              style={{ fontSize: "1.0625rem", color: "#6B4A40" }}
            >
              A personalised 28-day plan combining face yoga, lymphatic drainage,
              and pilates — designed to help you look and feel your best.
            </p>

            {/* CTAs */}
            <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-3">
              <a
                href="#quiz"
                className="btn-press inline-flex items-center justify-center gap-2.5 font-semibold px-7 py-4 rounded-2xl text-sm"
                style={{ backgroundColor: "#D99780", color: "#fff" }}
              >
                Get my free plan
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path d="M3 7.5h9M9 4l3.5 3.5L9 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#"
                className="btn-press inline-flex items-center justify-center gap-2.5 font-medium px-7 py-4 rounded-2xl text-sm"
                style={{
                  backgroundColor: "transparent",
                  border: "1.5px solid rgba(26,15,10,0.15)",
                  color: "#3D2820",
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.8 }}>
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Download free
              </a>
            </div>

            {/* Social proof */}
            <div className="animate-fade-up delay-400 flex items-center gap-4 pt-1">
              <div className="flex -space-x-2.5">
                {["#DBA882", "#C9816A", "#ECC9AE", "#D4A090", "#BF7A62"].map((c, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full ring-2 ring-white"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#D99780">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm" style={{ color: "#9A7D73" }}>
                  <span className="font-semibold" style={{ color: "#1A0F0A" }}>50,000+</span> women transformed
                </p>
              </div>
            </div>
          </div>

          {/* ── iPhone mockup ── */}
          <div className="animate-fade-up delay-200 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Phone shell */}
              <div
                className="w-[260px] h-[530px] rounded-[3.25rem] p-[9px]"
                style={{
                  backgroundColor: "#1A0F0A",
                  boxShadow: "0 30px 70px rgba(26,15,10,0.20), 0 0 0 1px rgba(255,255,255,0.06) inset",
                }}
              >
                {/* Screen */}
                <div
                  className="w-full h-full rounded-[2.6rem] overflow-hidden flex flex-col"
                  style={{ backgroundColor: "#1C1410" }}
                >
                  {/* Status bar */}
                  <div className="flex items-center justify-between px-6 pt-5 pb-1.5">
                    <span className="text-[11px] font-semibold" style={{ color: "#7A6055" }}>9:41</span>
                    <div className="w-[90px] h-[18px] rounded-full" style={{ backgroundColor: "#0D0A07" }} />
                    <div className="flex items-center gap-1">
                      <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                        <rect x="0" y="2" width="3" height="8" rx="0.5" fill="#D99780" fillOpacity="0.4"/>
                        <rect x="4.5" y="1" width="3" height="9" rx="0.5" fill="#D99780" fillOpacity="0.6"/>
                        <rect x="9" y="0" width="3" height="10" rx="0.5" fill="#D99780"/>
                        <rect x="13.5" y="3" width="2" height="5" rx="0.5" fill="#D99780" fillOpacity="0.3" stroke="#D99780" strokeWidth="0.5"/>
                      </svg>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col px-5 pt-4 gap-5">
                    {/* Greeting */}
                    <div>
                      <p className="text-[11px] mb-0.5" style={{ color: "#7A6055" }}>Good morning ✨</p>
                      <p className="text-[15px] font-semibold" style={{ color: "#F5EDE4", fontFamily: "var(--font-playfair)" }}>
                        Day 4 of 28
                      </p>
                    </div>

                    {/* Progress bar */}
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-[11px] font-medium" style={{ color: "#9A7D73" }}>Your progress</span>
                        <span className="text-[11px] font-semibold" style={{ color: "#D99780" }}>14%</span>
                      </div>
                      <div className="h-1.5 rounded-full" style={{ backgroundColor: "rgba(217,151,128,0.15)" }}>
                        <div
                          className="h-full rounded-full"
                          style={{ width: "14%", backgroundColor: "#D99780" }}
                        />
                      </div>
                    </div>

                    {/* Sessions */}
                    <div className="flex flex-col gap-2">
                      <p className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: "#5C3F38" }}>
                        Today's sessions
                      </p>
                      {[
                        { label: "Face Yoga", duration: "8 min", done: true },
                        { label: "Lymphatic Flow", duration: "12 min", done: false },
                        { label: "Pilates Core", duration: "15 min", done: false },
                      ].map((s) => (
                        <div
                          key={s.label}
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl"
                          style={{
                            backgroundColor: s.done ? "rgba(217,151,128,0.15)" : "rgba(255,255,255,0.04)",
                            border: `1px solid ${s.done ? "rgba(217,151,128,0.3)" : "rgba(255,255,255,0.06)"}`,
                          }}
                        >
                          <div className="flex items-center gap-2.5">
                            <div
                              className="w-5 h-5 rounded-full flex items-center justify-center"
                              style={{
                                backgroundColor: s.done ? "rgba(217,151,128,0.3)" : "rgba(255,255,255,0.06)",
                              }}
                            >
                              {s.done && (
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                  <path d="M2 5l2.5 2.5L8 3" stroke="#D99780" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              )}
                            </div>
                            <span className="text-[12px] font-medium" style={{ color: s.done ? "#F5EDE4" : "#9A7D73" }}>
                              {s.label}
                            </span>
                          </div>
                          <span className="text-[11px]" style={{ color: "#5C3F38" }}>{s.duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom nav */}
                  <div
                    className="flex justify-around pb-6 pt-3 px-4"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                  >
                    {[
                      { label: "Home", active: true },
                      { label: "Plan", active: false },
                      { label: "Progress", active: false },
                      { label: "You", active: false },
                    ].map((t) => (
                      <div key={t.label} className="flex flex-col items-center gap-1.5">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: t.active ? "#D99780" : "rgba(255,255,255,0.1)" }}
                        />
                        <span className="text-[9px] font-medium" style={{ color: t.active ? "#D99780" : "#3D2820" }}>
                          {t.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge — rating */}
              <div
                className="absolute -right-10 top-[88px] flex items-center gap-3 px-4 py-3 rounded-2xl animate-float"
                style={{
                  backgroundColor: "#fff",
                  border: "1px solid rgba(26,15,10,0.08)",
                  boxShadow: "0 8px 28px rgba(26,15,10,0.10)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
                  style={{ backgroundColor: "rgba(217,151,128,0.12)" }}
                >
                  ⭐
                </div>
                <div>
                  <p className="text-[13px] font-semibold leading-tight" style={{ color: "#1A0F0A" }}>4.9 / 5</p>
                  <p className="text-[11px]" style={{ color: "#9A7D73" }}>App Store</p>
                </div>
              </div>

              {/* Floating badge — result */}
              <div
                className="absolute -left-12 bottom-[100px] px-4 py-3 rounded-2xl animate-float-delay"
                style={{
                  backgroundColor: "#fff",
                  border: "1px solid rgba(26,15,10,0.08)",
                  boxShadow: "0 8px 28px rgba(26,15,10,0.10)",
                }}
              >
                <p className="text-[13px] font-semibold" style={{ color: "#1A0F0A" }}>Jawline defined ✓</p>
                <p className="text-[11px] mt-0.5" style={{ color: "#D99780" }}>Week 2 result</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
