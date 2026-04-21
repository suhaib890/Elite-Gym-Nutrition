import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

const accentStyles = {
  mint: {
    badge: "border-mint/25 bg-mint/10 text-mint",
    button: "border-mint/30 text-mint hover:bg-mint hover:text-ink"
  },
  sky: {
    badge: "border-sky/25 bg-sky/10 text-sky",
    button: "border-sky/30 text-sky hover:bg-sky hover:text-ink"
  },
  coral: {
    badge: "border-coral/25 bg-coral/10 text-coral",
    button: "border-coral/30 text-coral hover:bg-coral hover:text-ink"
  }
};

export default function CollectionPage({ hero, sections }) {
  const styles = accentStyles[hero.accent] || accentStyles.sky;

  return (
    <div className="space-y-16">
      <PageHero eyebrow={hero.eyebrow} title={hero.title} subtitle={hero.subtitle} accent={hero.accent} />

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="glass-panel rounded-[1.75rem] p-8">
          <SectionHeading eyebrow={hero.sectionEyebrow} title={hero.sectionTitle} description={hero.sectionDescription} />
          <div className="grid gap-5 md:grid-cols-2">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <span
                  className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] ${styles.badge}`}
                >
                  {section.eyebrow}
                </span>
                <h3 className="mt-5 font-display text-3xl font-bold text-sand">{section.title}</h3>
                <p className="mt-3 text-white/70">{section.description}</p>
                <ul className="mt-5 space-y-3 text-sm text-white/65">
                  {section.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-white/40" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <aside className="glass-panel rounded-[1.75rem] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-white/50">Quick Routes</p>
          <div className="mt-6 space-y-4">
            {hero.quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center justify-between rounded-[1.25rem] border px-5 py-4 text-sm font-semibold transition ${styles.button}`}
              >
                <span>{link.label}</span>
                <span>Open</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm uppercase tracking-[0.28em] text-white/45">Why This Page Exists</p>
            <p className="mt-3 text-white/70">{hero.asideCopy}</p>
          </div>
        </aside>
      </section>
    </div>
  );
}
