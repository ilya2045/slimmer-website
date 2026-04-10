const features = [
  {
    tag: "Face & Body",
    title: "200+ guided workouts",
    benefit: "Face yoga, pilates, and lymphatic drainage — all in one place.",
    detail:
      "Every session is led by expert coaches, built for women, and designed to fit any schedule. 5 minutes or 30 — your body works on both.",
    bullets: [
      "Designed for every level — zero experience needed",
      "Sessions from 5 to 30 minutes",
      "New routines added every week",
    ],
    placeholderGradient: "linear-gradient(145deg, #EDD8C6 0%, #D9A888 55%, #C47A5A 100%)",
    placeholderHint: "Workout sessions",
  },
  {
    tag: "New",
    title: "Calorie scanner",
    benefit: "Point your camera at any meal. Know exactly what you're eating.",
    detail:
      "Instant calorie and macro breakdown for any food — no logging, no searching. Just snap, understand, and enjoy food without the guilt.",
    bullets: [
      "Identifies any food instantly",
      "Full calorie and macro breakdown",
      "No manual logging required",
    ],
    placeholderGradient: "linear-gradient(145deg, #F5E8DA 0%, #E8C5A0 55%, #D4956C 100%)",
    placeholderHint: "Food scanner",
  },
  {
    tag: "AI",
    title: "AI coach that adapts",
    benefit: "Your plan evolves as you do. No plateaus, ever.",
    detail:
      "Our AI reads your progress, energy, and consistency — then quietly adjusts your plan to keep you challenged, motivated, and moving forward.",
    bullets: [
      "Learns from your daily progress",
      "Auto-adjusts intensity and volume",
      "Keeps you consistently moving forward",
    ],
    placeholderGradient: "linear-gradient(145deg, #EBD8CC 0%, #D4A88A 55%, #BE8060 100%)",
    placeholderHint: "AI coaching",
  },
  {
    tag: "Tracking",
    title: "See yourself transform",
    benefit: "Side-by-side progress photos. Streaks. Milestones.",
    detail:
      "Log your journey with weekly photo check-ins and celebrate every win. Seeing the change in real time is the most powerful motivator there is.",
    bullets: [
      "Weekly side-by-side photo check-ins",
      "Streak and habit tracking",
      "Milestone celebrations built in",
    ],
    placeholderGradient: "linear-gradient(145deg, #F0DDD0 0%, #DDB89A 55%, #C8906A 100%)",
    placeholderHint: "Progress tracking",
  },
];

/* ── Placeholder visuals ─────────────────────────────────────────── */
const placeholderIcons = [
  /* 0 — workouts: woman silhouette */
  <svg key="0" viewBox="0 0 80 80" width="64" height="64" fill="none" aria-hidden="true">
    <ellipse cx="40" cy="15" rx="9" ry="10" fill="white" fillOpacity="0.35" />
    <path
      d="M26 36 Q24 52 27 66 Q33 69 40 69 Q47 69 53 66 Q56 52 54 36 Q47 28 40 28 Q33 28 26 36Z"
      fill="white"
      fillOpacity="0.35"
    />
    <path d="M27 48 Q18 53 14 62" stroke="white" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.35" />
    <path d="M53 48 Q62 53 66 62" stroke="white" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.35" />
  </svg>,
  /* 1 — calorie scanner: camera */
  <svg key="1" viewBox="0 0 80 80" width="64" height="64" fill="none" aria-hidden="true">
    <rect x="10" y="20" width="60" height="42" rx="8" stroke="white" strokeWidth="2.5" strokeOpacity="0.35" />
    <circle cx="40" cy="41" r="12" stroke="white" strokeWidth="2.5" strokeOpacity="0.35" />
    <circle cx="40" cy="41" r="5" fill="white" fillOpacity="0.3" />
    <path d="M29 20 L32 14 L48 14 L51 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.35" />
  </svg>,
  /* 2 — AI coach: upward trend */
  <svg key="2" viewBox="0 0 80 80" width="64" height="64" fill="none" aria-hidden="true">
    <path
      d="M10 62 Q22 46 32 43 Q42 38 52 28 Q60 20 70 18"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeOpacity="0.35"
    />
    <circle cx="32" cy="43" r="4" fill="white" fillOpacity="0.35" />
    <circle cx="52" cy="28" r="4" fill="white" fillOpacity="0.35" />
    <circle cx="70" cy="18" r="4" fill="white" fillOpacity="0.35" />
    <path d="M63 18 L70 18 L70 25" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.35" />
  </svg>,
  /* 3 — tracking: before/after frames */
  <svg key="3" viewBox="0 0 80 80" width="64" height="64" fill="none" aria-hidden="true">
    <rect x="6" y="14" width="28" height="52" rx="6" stroke="white" strokeWidth="2.5" strokeOpacity="0.3" />
    <rect x="46" y="14" width="28" height="52" rx="6" fill="white" fillOpacity="0.12" stroke="white" strokeWidth="2.5" strokeOpacity="0.4" />
    <path d="M37 40 L43 40" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.5" />
    <path d="M41 37 L44 40 L41 43" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
  </svg>,
];

function FeaturePlaceholder({
  gradient,
  hint,
  iconIndex,
}: {
  gradient: string;
  hint: string;
  iconIndex: number;
}) {
  return (
    <div
      className="w-full md:flex-1 rounded-3xl flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: gradient,
        aspectRatio: "4/3",
        minHeight: "260px",
      }}
    >
      <div className="flex flex-col items-center gap-4">
        {placeholderIcons[iconIndex]}
        <span
          className="text-[10px] font-semibold tracking-[0.18em] uppercase"
          style={{ color: "rgba(255,255,255,0.45)" }}
        >
          {hint}
        </span>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="bg-white py-28">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <div className="sr text-center max-w-xl mx-auto mb-20">
          <span
            className="text-[11px] font-semibold tracking-[0.14em] uppercase"
            style={{ color: "#D99780" }}
          >
            Built for results
          </span>
          <h2
            className="mt-3 leading-tight tracking-tight"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(1.9rem, 4vw, 2.6rem)",
              color: "#1A0F0A",
              letterSpacing: "-0.02em",
            }}
          >
            Everything you need.
            <br />
            Nothing you don't.
          </h2>
          <p className="mt-4 text-sm leading-relaxed max-w-sm mx-auto" style={{ color: "#9A7D73" }}>
            Four features working together so every part of you — face, body, and mindset — transforms at once.
          </p>
        </div>

        {/* Alternating feature rows */}
        <div className="flex flex-col">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`sr py-16 md:py-20 flex flex-col gap-10 items-center ${
                i % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"
              } md:gap-16`}
              style={
                i > 0
                  ? { borderTop: "1px solid rgba(138,106,96,0.1)" }
                  : undefined
              }
            >
              {/* Placeholder */}
              <FeaturePlaceholder
                gradient={f.placeholderGradient}
                hint={f.placeholderHint}
                iconIndex={i}
              />

              {/* Text block */}
              <div className="w-full md:flex-1 flex flex-col gap-5">
                {/* Tag */}
                <span
                  className="w-fit text-[10px] font-semibold tracking-[0.14em] uppercase px-3 py-1.5 rounded-full"
                  style={{
                    backgroundColor: "rgba(217,151,128,0.1)",
                    color: "#BE7D62",
                  }}
                >
                  {f.tag}
                </span>

                {/* Heading + benefit */}
                <div className="flex flex-col gap-2">
                  <h3
                    className="leading-tight tracking-tight"
                    style={{
                      fontFamily: "var(--font-playfair)",
                      fontSize: "clamp(1.6rem, 3vw, 2.1rem)",
                      color: "#1A0F0A",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-sm font-semibold leading-snug" style={{ color: "#D99780" }}>
                    {f.benefit}
                  </p>
                </div>

                {/* Detail */}
                <p className="text-sm leading-relaxed" style={{ color: "#6B4A40" }}>
                  {f.detail}
                </p>

                {/* Bullets */}
                <ul className="flex flex-col gap-2.5">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span
                        className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: "rgba(217,151,128,0.13)" }}
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path
                            d="M2 5l2.5 2.5L8 3"
                            stroke="#D99780"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-sm leading-snug" style={{ color: "#6B4A40" }}>
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
