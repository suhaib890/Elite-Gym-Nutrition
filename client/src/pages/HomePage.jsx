import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ProductGrid from "../components/ProductGrid";
import SectionHeading from "../components/SectionHeading";
import AntiGravityScene from "../components/AntiGravityScene";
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

const sceneOptions = [
  { id: 1, label: "Scene 1", main: "pic1", orbit: "pic2, pic3" },
  { id: 2, label: "Scene 2", main: "pic3", orbit: "pic1, pic2" },
  { id: 3, label: "Scene 3", main: "pic2", orbit: "pic3, pic1" }
];

const accentMap = {
  mint: "border-mint/25 bg-mint/10 text-mint",
  sky: "border-sky/25 bg-sky/10 text-sky",
  coral: "border-coral/25 bg-coral/10 text-coral"
};

export default function HomePage() {
  const [currentScene, setCurrentScene] = useState(1);
  const { products, isLoading, error } = useProducts();

  const featuredProducts = products.filter((product) => product.featured);

  return (
    <div className="space-y-16">
      <section className="relative h-[60vh] lg:h-[70vh]">
        <AntiGravityScene scene={currentScene} className="absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
          <div className="text-center z-10">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-white mb-4">
              Premium Nutrition
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white">
              Anti-Gravity Fitness Meals
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
              Floating 3D nutrition experience with cinematic lighting
            </p>
          </div>
          <div className="mt-8 flex gap-4 z-10">
            {sceneOptions.map((scene) => (
              <button
                key={scene.id}
                onClick={() => setCurrentScene(scene.id)}
                className={`rounded-full border px-6 py-2 text-sm font-semibold transition-all ${
                  currentScene === scene.id
                    ? "bg-white/30 border-white/50 text-white"
                    : "bg-white/5 border-white/20 text-white/70 hover:bg-white/10"
                }`}
              >
                {scene.label}
              </button>
            ))}
          </div>
        </div>
      </section>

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

      {/* 📍 Find Us Section */}
      <section className="glass-panel rounded-[1.75rem] p-8 overflow-hidden relative group">
        <div className="absolute inset-0 bg-sky/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none z-10"></div>
        
        <div className="text-center mb-10 relative z-20">
          <span className="inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] border-sky/25 bg-sky/10 text-sky mb-4">
            Location
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-sand">FIND US</h2>
          <p className="mt-3 text-white/70 max-w-lg mx-auto">
            Visit our elite facility and experience premium nutrition firsthand.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto w-full h-[300px] md:h-[400px] rounded-[1.5rem] overflow-hidden border border-white/10 shadow-2xl z-20 bg-black/50">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.686524329241!2d77.30050867549774!3d28.54914107570995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce557efc41627%3A0x7907fa34a083c4a2!2sA%2050%2C%20Gym%20City%2C%2051%20Main%20Road%2C%20Thokar%20Number%206%2C%20Shaheen%20Bagh%2C%20Jamia%20Nagar%2C%20Okhla%2C%20New%20Delhi%2C%20Delhi%20110025!5e0!3m2!1sen!2sin!4v1713759900000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'grayscale(20%) contrast(1.2)' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          ></iframe>
        </div>
        
        <div className="mt-8 flex justify-center relative z-20">
          <a 
            href="https://maps.app.goo.gl/CMWR7UsiX6PJyuNr6" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-sky/20 border border-sky/30 px-8 py-4 text-sm font-bold uppercase tracking-widest text-sky transition-all hover:bg-sky/30 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(14,165,233,0.2)]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            Get Directions
          </a>
        </div>
      </section>
    </div>
  );
}
