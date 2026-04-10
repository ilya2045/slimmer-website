"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b border-black/[0.06] transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_20px_rgba(26,15,10,0.07)] bg-white/99" : "bg-white/96"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span
          className="text-[1.35rem] font-semibold tracking-tight"
          style={{ fontFamily: "var(--font-playfair)", color: "#1A0F0A", letterSpacing: "-0.02em" }}
        >
          slimmer
        </span>

        <a
          href="#quiz"
          className="btn-press inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full"
          style={{ backgroundColor: "#1A0F0A", color: "#FDFAF7" }}
        >
          Get my free plan
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </header>
  );
}
