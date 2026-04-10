const stats = [
  { value: "50K+", label: "Women using Slimmer" },
  { value: "4.9", label: "App Store rating" },
  { value: "200+", label: "Guided routines" },
  { value: "8 min", label: "Average daily session" },
];

export default function SocialProof() {
  return (
    <section className="bg-warm-700 py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center gap-1">
              <span
                className="text-3xl font-semibold text-peach-200"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {stat.value}
              </span>
              <span className="text-sm text-warm-300">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
