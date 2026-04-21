import FloatingScene from "./FloatingScene";

export default function PageHero({ eyebrow, title, subtitle, accent = "sky" }) {
  const accentClass = {
    mint: "from-mint/20 to-transparent text-mint",
    sky: "from-sky/20 to-transparent text-sky",
    coral: "from-coral/20 to-transparent text-coral"
  }[accent];

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-16 shadow-soft sm:px-10">
      <FloatingScene accent={accent} />
      <div className={`absolute inset-0 bg-gradient-to-br ${accentClass}`} />
      <div className="relative z-10 max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-white/65">{eyebrow}</p>
        <h1 className="font-display text-5xl font-bold leading-none text-sand sm:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-white/75 text-balance">{subtitle}</p>
      </div>
    </section>
  );
}
