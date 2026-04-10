"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 4500;

const cards = [
  {
    name: "Sofia M.",
    days: "28 days",
    concern: "Jawline definition",
    quote: "I genuinely didn't recognise myself in photos after week three. My jawline is completely changed.",
    beforeBg: "linear-gradient(160deg, #D9CFC9 0%, #C4B5AE 100%)",
    afterBg:  "linear-gradient(160deg, #EDD5C3 0%, #D9A888 100%)",
  },
  {
    name: "Emma R.",
    days: "21 days",
    concern: "Face puffiness",
    quote: "Woke up and my face was just… different. The lymphatic drainage is no joke.",
    beforeBg: "linear-gradient(160deg, #D4C9C3 0%, #BEADA6 100%)",
    afterBg:  "linear-gradient(160deg, #EBD5C4 0%, #D4A585 100%)",
  },
  {
    name: "Lara K.",
    days: "14 days",
    concern: "Body confidence",
    quote: "Two weeks and I already feel stronger. The pilates sessions are actually fun.",
    beforeBg: "linear-gradient(160deg, #D8D0CB 0%, #C3B5AE 100%)",
    afterBg:  "linear-gradient(160deg, #EDD8C7 0%, #D8AC8C 100%)",
  },
  {
    name: "Priya D.",
    days: "28 days",
    concern: "Skin lift & tone",
    quote: "People keep asking if I've had something done. I just tell them I found the right app.",
    beforeBg: "linear-gradient(160deg, #D6CCC6 0%, #C0B0A9 100%)",
    afterBg:  "linear-gradient(160deg, #ECD6C6 0%, #D6A88A 100%)",
  },
  {
    name: "Mia T.",
    days: "28 days",
    concern: "Lift & posture",
    quote: "My posture transformed and my face looks lifted. I feel like a completely new person.",
    beforeBg: "linear-gradient(160deg, #D7CEC8 0%, #C1B2AB 100%)",
    afterBg:  "linear-gradient(160deg, #ECDBCB 0%, #D7AA8C 100%)",
  },
  {
    name: "Zara H.",
    days: "21 days",
    concern: "Double chin",
    quote: "Three weeks and the change under my chin is visible in every photo. Obsessed.",
    beforeBg: "linear-gradient(160deg, #DDD5CF 0%, #C7B8B1 100%)",
    afterBg:  "linear-gradient(160deg, #EDD8C8 0%, #DAAC8D 100%)",
  },
];

const PER_PAGE = 3;
const TOTAL_PAGES = Math.ceil(cards.length / PER_PAGE);

function PersonSilhouette({ slim }: { slim?: boolean }) {
  return (
    <svg
      viewBox="0 0 60 100"
      fill="none"
      className="absolute bottom-0 left-1/2 -translate-x-1/2"
      style={{ width: slim ? 40 : 50, height: slim ? 72 : 84, opacity: 0.3 }}
    >
      <ellipse cx="30" cy={slim ? 12 : 14} rx={slim ? 9 : 11} ry={slim ? 10 : 12} fill="white" />
      <path
        d={slim
          ? "M18 35 Q14 55 16 80 Q22 82 30 82 Q38 82 44 80 Q46 55 42 35 Q36 28 30 28 Q24 28 18 35Z"
          : "M14 38 Q9 60 12 84 Q20 87 30 87 Q40 87 48 84 Q51 60 46 38 Q39 30 30 30 Q21 30 14 38Z"}
        fill="white"
      />
    </svg>
  );
}

type CardData = (typeof cards)[0];

function TransformCard({ name, days, concern, quote, beforeBg, afterBg }: CardData) {
  return (
    <div
      className="flex flex-col rounded-2xl overflow-hidden"
      style={{
        border: "1px solid rgba(138,106,96,0.14)",
        boxShadow: "0 4px 20px rgba(26,15,10,0.07)",
      }}
    >
      {/* Before / After image area — taller for impact */}
      <div className="flex relative" style={{ height: "300px" }}>
        {/* Before */}
        <div
          className="flex-1 relative flex items-end justify-center pb-4"
          style={{ background: beforeBg }}
        >
          <PersonSilhouette />
          <span
            className="relative z-10 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
            style={{ backgroundColor: "rgba(0,0,0,0.18)", color: "rgba(255,255,255,0.85)" }}
          >
            Before
          </span>
        </div>

        {/* Divider line */}
        <div
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px z-10"
          style={{ backgroundColor: "rgba(255,255,255,0.5)" }}
        />

        {/* Arrow badge */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,0.14)" }}
        >
          <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 6h7M7 3l3 3-3 3" stroke="#D99780" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* After */}
        <div
          className="flex-1 relative flex items-end justify-center pb-4"
          style={{ background: afterBg }}
        >
          <PersonSilhouette slim />
          <span
            className="relative z-10 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
            style={{ backgroundColor: "rgba(0,0,0,0.15)", color: "rgba(255,255,255,0.9)" }}
          >
            After
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="bg-white px-5 py-5 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold leading-tight" style={{ color: "#1A0F0A" }}>
              {name}
            </p>
            <p className="text-[11px] mt-0.5" style={{ color: "#9A7D73" }}>{concern}</p>
          </div>
          <span
            className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: "rgba(217,151,128,0.1)", color: "#BE7D62" }}
          >
            {days}
          </span>
        </div>

        <p className="text-xs leading-relaxed" style={{ color: "#6B4A40", fontStyle: "italic" }}>
          "{quote}"
        </p>

        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill="#D99780">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Transformations() {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const visible = cards.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  const goNext = useCallback(() => {
    setDir(1);
    setPage((p) => (p + 1) % TOTAL_PAGES);
  }, []);

  function goPrev() {
    setDir(-1);
    setPage((p) => (p - 1 + TOTAL_PAGES) % TOTAL_PAGES);
  }

  function goTo(i: number) {
    setDir(i > page ? 1 : -1);
    setPage(i);
  }

  /* ── Auto-advance ── */
  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(goNext, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [page, paused, goNext]);

  return (
    <section
      className="py-24"
      style={{ backgroundColor: "#FDFAF7" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Header row */}
        <div className="sr flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span
              className="text-[11px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: "#D99780" }}
            >
              Real results
            </span>
            <h2
              className="mt-2 leading-tight tracking-tight"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(1.9rem, 4vw, 2.6rem)",
                color: "#1A0F0A",
                letterSpacing: "-0.02em",
              }}
            >
              GLOWUP Transformations
            </h2>
            <p className="mt-1.5 text-sm" style={{ color: "#9A7D73" }}>
              Achieved by real women using Slimmer in 14–28 days.
            </p>
          </div>

          {/* Stars + arrow nav */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#D99780">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium" style={{ color: "#9A7D73" }}>
                4.9 · 2,400+ reviews
              </span>
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={goPrev}
                aria-label="Previous"
                className="btn-press w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  border: "1.5px solid rgba(138,106,96,0.2)",
                  backgroundColor: "#fff",
                  color: "#6B4A40",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={goNext}
                aria-label="Next"
                className="btn-press w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  border: "1.5px solid rgba(138,106,96,0.2)",
                  backgroundColor: "#fff",
                  color: "#6B4A40",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Cards — keyed to page so CSS animation re-fires */}
        <div
          key={page}
          className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 ${
            dir === 1 ? "carousel-next" : "carousel-prev"
          }`}
        >
          {visible.map((card) => (
            <TransformCard key={card.name} {...card} />
          ))}
        </div>

        {/* Page dots with progress fill on active */}
        <div className="flex items-center justify-center gap-2.5 mt-8">
          {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to page ${i + 1}`}
              className="relative rounded-full overflow-hidden transition-all duration-300"
              style={{
                width: i === page ? "36px" : "8px",
                height: "8px",
                backgroundColor: i === page ? "rgba(217,151,128,0.25)" : "rgba(217,151,128,0.25)",
                flexShrink: 0,
              }}
            >
              {i === page && (
                <span
                  key={page}
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    backgroundColor: "#D99780",
                    animation: paused
                      ? "none"
                      : `dot-progress ${AUTOPLAY_MS}ms linear forwards`,
                  }}
                />
              )}
              {i !== page && (
                <span
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: "rgba(217,151,128,0.3)" }}
                />
              )}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
