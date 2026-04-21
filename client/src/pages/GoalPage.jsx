import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ProductGrid from "../components/ProductGrid";
import SectionHeading from "../components/SectionHeading";
import { useProducts } from "../hooks/useProducts";

export default function GoalPage({ goal, theme }) {
  const { products, isLoading, error } = useProducts(goal);

  return (
    <div className="space-y-16">
      <PageHero
        eyebrow={theme.eyebrow}
        title={theme.title}
        subtitle={theme.subtitle}
        accent={theme.accent}
      />

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-panel rounded-[1.75rem] p-8">
          <SectionHeading
            eyebrow="Filtered Products"
            title={`Built for ${theme.title}`}
            description="Results are fetched from the backend with a goal query, keeping filtering logic in the API."
          />
          {isLoading ? <p className="text-white/70">Loading products...</p> : null}
          {error ? <p className="text-red-300">{error}</p> : null}
          {!isLoading && !error ? <ProductGrid products={products} accent={theme.accent} /> : null}
        </div>

        <aside className="glass-panel rounded-[1.75rem] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-white/50">How it works</p>
          <div className="mt-6 space-y-5">
            <div>
              <h3 className="font-display text-2xl text-sand">1. Filter by goal</h3>
              <p className="mt-2 text-white/70">Each page sends a goal-specific API request to `/products`.</p>
            </div>
            <div>
              <h3 className="font-display text-2xl text-sand">2. Review macros</h3>
              <p className="mt-2 text-white/70">Cards expose calories, protein, carbs, and category fit at a glance.</p>
            </div>
            <div>
              <h3 className="font-display text-2xl text-sand">3. Add to plan</h3>
              <p className="mt-2 text-white/70">Plan actions post to the user API and update the shared React context.</p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <Link
              to="/meals"
              className="inline-flex w-full items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-white/20 hover:text-white"
            >
              <span>Open meals page</span>
              <span>Go</span>
            </Link>
            <Link
              to="/supplements"
              className="inline-flex w-full items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-white/20 hover:text-white"
            >
              <span>Open supplements page</span>
              <span>Go</span>
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
