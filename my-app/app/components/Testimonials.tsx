"use client";

import { useState } from "react";

const reviews = [
  {
    name: "Sofia M.",
    age: "28",
    avatar: "#DBA882",
    stars: 5,
    result: "Jawline visible after 2 weeks",
    text: "I've tried everything for my jawline and nothing worked until Slimmer. The face yoga actually moves muscles I didn't know I had. Two weeks in and my boyfriend noticed without me saying anything.",
  },
  {
    name: "Emma R.",
    age: "34",
    avatar: "#C9816A",
    stars: 5,
    result: "Lost 4 lbs of puffiness in 10 days",
    text: "The lymphatic drainage is genuinely life-changing. I used to wake up with such a puffy face. Now I get up and actually like what I see in the mirror. The routines are short and I actually stick to them.",
  },
  {
    name: "Lara K.",
    age: "31",
    avatar: "#ECC9AE",
    stars: 5,
    result: "Finally confident in photos",
    text: "After having kids I completely lost confidence in my appearance. Slimmer gave me something just for me. 28 days later I booked a photoshoot. I haven't done that in five years.",
  },
  {
    name: "Priya D.",
    age: "26",
    avatar: "#D4A090",
    stars: 5,
    result: "Posture transformed in 3 weeks",
    text: "The pilates section genuinely changed how I carry myself. I stand differently, I feel stronger, and people keep asking if I've changed something. I tell them it's Slimmer.",
  },
  {
    name: "Mia T.",
    age: "41",
    avatar: "#BF7A62",
    stars: 5,
    result: "Skin lifted and toned naturally",
    text: "At 41 I was starting to notice sagging. I didn't want fillers — I wanted a natural solution. The face yoga genuinely lifted my cheeks and brow. My dermatologist even asked what I was doing.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#C9816A">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  function prev() {
    setActive((a) => (a - 1 + reviews.length) % reviews.length);
  }
  function next() {
    setActive((a) => (a + 1) % reviews.length);
  }

  return (
    <section className="py-28 bg-dark-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-medium tracking-widest uppercase text-peach-400">
            Real women, real results
          </span>
          <h2
            className="mt-3 text-4xl font-semibold text-warm-100 leading-snug"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            They found their glow.
            <br />
            You can too.
          </h2>
          {/* Overall rating */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#C9816A">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="text-warm-300 text-sm font-medium">4.9 from 2,400+ reviews</span>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{
                transform: `translateX(-${active * 100}%)`,
                transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
              }}
            >
              {reviews.map((r) => (
                <div key={r.name} className="w-full shrink-0 px-2">
                  <div className="max-w-2xl mx-auto bg-dark-700 border border-warm-600/20 rounded-3xl p-8 flex flex-col gap-5">
                    <div className="flex items-start justify-between">
                      <Stars />
                      <span className="text-xs font-medium text-peach-400 bg-peach-400/10 border border-peach-400/20 px-3 py-1 rounded-full">
                        {r.result}
                      </span>
                    </div>
                    <p className="text-warm-200 leading-relaxed text-base">"{r.text}"</p>
                    <div className="flex items-center gap-3 pt-2 border-t border-warm-700/40">
                      <div className="w-10 h-10 rounded-full" style={{ backgroundColor: r.avatar }} />
                      <div>
                        <p className="text-sm font-semibold text-warm-100">{r.name}</p>
                        <p className="text-xs text-warm-500">Age {r.age} · Verified download</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="btn-press w-10 h-10 rounded-full bg-dark-700 border border-warm-600/30 flex items-center justify-center text-warm-300 hover:border-peach-400/40 hover:text-peach-300 transition-colors duration-150"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? "20px" : "8px",
                    height: "8px",
                    backgroundColor: i === active ? "#D99780" : "#F0E6DC",
                    transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="btn-press w-10 h-10 rounded-full bg-dark-700 border border-warm-600/30 flex items-center justify-center text-warm-300 hover:border-peach-400/40 hover:text-peach-300 transition-colors duration-150"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
