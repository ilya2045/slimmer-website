"use client";

import { useState } from "react";

const questions = [
  {
    q: "Will I really see results in 28 days?",
    a: "Yes — and most women see changes much sooner. Face puffiness typically reduces within 5–7 days of consistent lymphatic drainage. Jawline definition from face yoga is usually noticeable by week 2. Body changes vary, but you'll feel stronger and more energised from your very first week.",
  },
  {
    q: "Do I need any equipment or experience?",
    a: "None at all. Every routine in Slimmer requires just you — no weights, no resistance bands, no gym. All sessions are guided step-by-step and are designed for complete beginners, so you can start from zero and build at your own pace.",
  },
  {
    q: "Does face yoga actually work?",
    a: "Yes — it's backed by science. A Northwestern University study found that 30 minutes of daily facial exercises over 20 weeks made participants look up to 3 years younger. Slimmer makes these techniques accessible, guided, and effective for all ages.",
  },
  {
    q: "How is Slimmer different from YouTube videos?",
    a: "Slimmer builds a personalised plan around your specific concerns, tracks your progress, and guides you day by day — so you're never unsure what to do next. It's the difference between googling random exercises and having a structured 28-day program built just for you.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Absolutely. You can cancel directly through the App Store at any time with no questions asked. Your subscription won't renew after you cancel. We also offer a 7-day free trial so you can experience the full app before committing.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-warm-700/50 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-medium text-warm-200 text-sm sm:text-base">{q}</span>
        <span
          className="shrink-0 w-7 h-7 rounded-full bg-dark-600 border border-warm-600/30 flex items-center justify-center transition-transform duration-250"
          style={{
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M5.5 1v9M1 5.5h9" stroke="#8A6D65" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: open ? "300px" : "0px",
          transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        <p className="pb-5 text-sm leading-relaxed text-warm-400">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-28 bg-dark-900">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-medium tracking-widest uppercase text-peach-400">
            Got questions?
          </span>
          <h2
            className="mt-3 text-4xl font-semibold text-warm-100"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            We've got answers
          </h2>
        </div>

        <div className="bg-dark-700 border border-warm-600/20 rounded-3xl px-8">
          {questions.map((item) => (
            <FAQItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
