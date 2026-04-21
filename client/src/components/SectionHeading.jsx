export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-white/55">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold text-sand sm:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-lg text-white/70">{description}</p> : null}
    </div>
  );
}
