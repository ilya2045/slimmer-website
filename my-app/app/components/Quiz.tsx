"use client";

import { useState } from "react";

const questions = [
  {
    id: "concern",
    question: "What is your main concern?",
    options: [
      { value: "jawline", label: "Jawline & face definition" },
      { value: "bloating", label: "Puffiness & bloating" },
      { value: "body", label: "Body toning & weight" },
      { value: "all", label: "All of the above" },
    ],
  },
  {
    id: "time",
    question: "How much time do you have daily?",
    options: [
      { value: "5",  label: "5 minutes"   },
      { value: "10", label: "10 minutes"  },
      { value: "20", label: "20 minutes"  },
      { value: "30", label: "30+ minutes" },
    ],
  },
  {
    id: "goal",
    question: "What is your goal in 28 days?",
    options: [
      { value: "slim",      label: "Look slimmer & defined" },
      { value: "glow",      label: "Glowing, lifted skin"   },
      { value: "confident", label: "Feel confident again"   },
      { value: "healthy",   label: "Build a healthy habit"  },
    ],
  },
];

const planResults: Record<string, { title: string; description: string }> = {
  default: {
    title: "Your personalised plan is ready",
    description:
      "Based on your answers, we've built a 28-day program combining face yoga, lymphatic drainage, and pilates — tailored to your goals and schedule.",
  },
  jawline: {
    title: "Your jawline sculpting plan is ready",
    description:
      "A 28-day face yoga and lymphatic drainage program focused on defining your jawline, reducing puffiness, and lifting your features naturally.",
  },
  bloating: {
    title: "Your de-puff & drainage plan is ready",
    description:
      "Your 28-day plan centres on lymphatic drainage, gentle pilates, and face yoga to reduce puffiness, improve circulation, and make you feel lighter.",
  },
  body: {
    title: "Your body transformation plan is ready",
    description:
      "A 28-day pilates-first program designed to tone, sculpt, and strengthen — with face yoga so your whole self transforms together.",
  },
  all: {
    title: "Your full-body transformation plan is ready",
    description:
      "The complete Slimmer experience — face yoga, lymphatic drainage, and pilates in a seamless 28-day daily ritual.",
  },
};

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const current = questions[step];
  const isResult = step === 3;
  const result = planResults[answers.concern ?? "default"] ?? planResults.default;

  function handleNext() {
    if (!selected) return;
    setAnswers((prev) => ({ ...prev, [current.id]: selected }));
    setSelected(null);
    setStep((s) => s + 1);
  }

  function handleReset() {
    setStep(0);
    setAnswers({});
    setSelected(null);
  }

  return (
    <section id="quiz" className="py-28 relative overflow-hidden" style={{ backgroundColor: "#FDFAF7" }}>
      <div className="max-w-lg mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-10">
          <span
            className="text-[11px] font-semibold tracking-[0.14em] uppercase"
            style={{ color: "#D99780" }}
          >
            Personalised for you
          </span>
          <h2
            className="mt-3 leading-tight tracking-tight"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(1.9rem, 4vw, 2.5rem)",
              color: "#1A0F0A",
              letterSpacing: "-0.02em",
            }}
          >
            Find your perfect plan
          </h2>
          <p className="mt-2 text-sm" style={{ color: "#9A7D73" }}>
            3 quick questions — takes under a minute
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-3xl p-8"
          style={{
            backgroundColor: "#fff",
            border: "1px solid rgba(138,106,96,0.12)",
            boxShadow: "0 4px 24px rgba(26,15,10,0.06)",
          }}
        >
          {!isResult ? (
            <div key={`q-${step}`} className="quiz-slide">
              {/* Progress */}
              <div className="flex gap-1.5 mb-8">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className="h-[3px] flex-1 rounded-full"
                    style={{
                      backgroundColor: i <= step ? "#D99780" : "#F0E6DC",
                      transition: "background-color 300ms cubic-bezier(0.23,1,0.32,1)",
                    }}
                  />
                ))}
              </div>

              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-3" style={{ color: "#C4A89A" }}>
                Question {step + 1} of {questions.length}
              </p>
              <h3
                className="text-xl font-semibold mb-7 leading-snug"
                style={{ fontFamily: "var(--font-playfair)", color: "#1A0F0A", letterSpacing: "-0.01em" }}
              >
                {current.question}
              </h3>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                {current.options.map((opt) => {
                  const isSelected = selected === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setSelected(opt.value)}
                      className="btn-press flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-left w-full"
                      style={{
                        backgroundColor: isSelected ? "rgba(217,151,128,0.1)" : "#FDFAF7",
                        border: `1.5px solid ${isSelected ? "#D99780" : "rgba(138,106,96,0.18)"}`,
                        color: isSelected ? "#1A0F0A" : "#6B4A40",
                      }}
                    >
                      <span className="text-sm font-medium">{opt.label}</span>
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: isSelected ? "#D99780" : "transparent",
                          border: `1.5px solid ${isSelected ? "#D99780" : "rgba(138,106,96,0.3)"}`,
                          transition: "all 150ms cubic-bezier(0.23,1,0.32,1)",
                        }}
                      >
                        {isSelected && (
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M2 5l2.5 2.5L8 3" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleNext}
                disabled={!selected}
                className="btn-press w-full py-4 rounded-xl font-semibold text-sm"
                style={{
                  backgroundColor: selected ? "#D99780" : "#F0E6DC",
                  color: selected ? "#fff" : "#C4A89A",
                  cursor: selected ? "pointer" : "default",
                }}
              >
                {step === questions.length - 1 ? "See my plan" : "Continue"}
              </button>
            </div>
          ) : (
            <div key="result" className="quiz-slide flex flex-col items-center text-center gap-6">
              {/* Checkmark */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: "rgba(217,151,128,0.12)", border: "1px solid rgba(217,151,128,0.25)" }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l4.5 4.5L19 7" stroke="#D99780" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div>
                <h3
                  className="text-xl font-semibold mb-2.5 leading-snug"
                  style={{ fontFamily: "var(--font-playfair)", color: "#1A0F0A", letterSpacing: "-0.01em" }}
                >
                  {result.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B4A40" }}>
                  {result.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "Face Yoga",
                  answers.time ? `${answers.time} min / day` : "Flexible",
                  "Lymphatic Drainage",
                  "Pilates",
                  "28 days",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{
                      backgroundColor: "#F8F1EA",
                      border: "1px solid rgba(138,106,96,0.14)",
                      color: "#6B4A40",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="#"
                className="btn-press w-full flex items-center justify-center gap-3 py-4 rounded-xl font-semibold text-sm"
                style={{ backgroundColor: "#D99780", color: "#fff" }}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Download on the App Store — Free
              </a>

              <button
                onClick={handleReset}
                className="text-xs font-medium"
                style={{ color: "#C4A89A" }}
              >
                Retake quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
