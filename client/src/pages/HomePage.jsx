import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ProductGrid from "../components/ProductGrid";
import SectionHeading from "../components/SectionHeading";
import { useProducts } from "../hooks/useProducts";

const goals = [
  {
    slug: "weight-loss",
    title: "Weight Loss",
    eyebrow: "Lean and athletic",
    description: "High-protein meals with tighter calories for cutting phases and appetite control.",
    accent: "mint"
  },
  {
    slug: "muscle-build",
    title: "Muscle Build",
    eyebrow: "Strength and recovery",
    description: "Balanced meals and recovery-focused nutrition for performance and hypertrophy.",
    accent: "sky"
  },
  {
    slug: "weight-gain",
    title: "Weight Gain",
    eyebrow: "Mass and power",
    description: "Calorie-dense options for surplus eating, recovery, and steady size progression.",
    accent: "coral"
  }
];

const supportRoutes = [
  {
    to: "/protocol",
    title: "Nutrition Protocol",
    description: "See the full flow from training goal to daily plan.",
    accent: "sky"
  },
  {
    to: "/meals",
    title: "Meals Hub",
    description: "Browse meal-focused sections with direct goal routing.",
    accent: "coral"
  },
  {
    to: "/supplements",
    title: "Supplements Hub",
    description: "Open the support stack page for recovery and performance.",
    accent: "mint"
  }
];

const accentMap = {
  mint: "border-mint/25 bg-mint/10 text-mint",
  sky: "border-sky/25 bg-sky/10 text-sky",
  coral: "border-coral/25 bg-coral/10 text-coral"
};

export default function HomePage() {
  const { products, isLoading, error } = useProducts();

  const featuredProducts = products.filter((product) => product.featured);

  return (
    <div className="space-y-16">
      <PageHero
        eyebrow="Goal-based nutrition"
        title="Meals and supplements matched to your training phase."
        subtitle="Browse curated products for cutting, muscle gain, or bulking and build a plan without leaving the same flow."
        accent="sky"
      />

      <section className="grid gap-6 lg:grid-cols-3">
        {supportRoutes.map((route) => (
          <Link
            key={route.to}
            to={route.to}
            className="glass-panel group rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1 hover:border-white/20"
          >
            <span
              className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] ${accentMap[route.accent]}`}
            >
              Connected page
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold text-sand">{route.title}</h2>
            <p className="mt-3 text-white/70">{route.description}</p>
            <span className="mt-6 inline-flex text-sm font-semibold text-white/80 transition group-hover:text-white">
              Open page
            </span>
          </Link>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel rounded-[1.75rem] p-8">
          <SectionHeading
            eyebrow="Start Here"
            title="Pick the goal that matches your current block"
            description="Each route filters products from the backend by goal, so the experience stays simple while the API owns the segmentation."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {goals.map((goal) => (
              <Link
                key={goal.slug}
                to={`/${goal.slug}`}
                className="group rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <span
                  className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] ${accentMap[goal.accent]}`}
                >
                  {goal.eyebrow}
                </span>
                <h3 className="mt-5 font-display text-3xl font-bold text-sand">{goal.title}</h3>
                <p className="mt-3 text-white/70">{goal.description}</p>
                <span className="mt-6 inline-flex text-sm font-semibold text-white/80 transition group-hover:text-white">
                  Explore products
                </span>
              </Link>
            ))}
          </div>
        </div>

        <aside className="glass-panel rounded-[1.75rem] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-white/50">System snapshot</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
              <div className="text-4xl font-display font-bold text-sand">3</div>
              <p className="mt-2 text-white/65">Training goals with dedicated routes and themed views.</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
              <div className="text-4xl font-display font-bold text-sand">{products.length || 0}</div>
              <p className="mt-2 text-white/65">Products available from the backend catalog.</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
              <div className="text-4xl font-display font-bold text-sand">{featuredProducts.length || 0}</div>
              <p className="mt-2 text-white/65">Featured items highlighted on the landing page.</p>
            </div>
          </div>
        </aside>
      </section>

      <section className="glass-panel rounded-[1.75rem] p-8">
        <SectionHeading
          eyebrow="Featured Products"
          title="Popular picks across every goal"
          description="These items are flagged as featured in the product catalog and surfaced here before visitors drill into a specific goal. Each card now gives a direct route to its matching goal page."
        />
        {isLoading ? <p className="text-white/70">Loading products...</p> : null}
        {error ? <p className="text-red-300">{error}</p> : null}
        {!isLoading && !error ? <ProductGrid products={featuredProducts} accent="sky" /> : null}
      </section>
    </div>
  );
}
