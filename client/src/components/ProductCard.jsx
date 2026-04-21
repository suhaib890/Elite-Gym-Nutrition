import { useState } from "react";
import { Link } from "react-router-dom";
import { usePlan } from "../context/PlanContext";

export default function ProductCard({ product, accent = "sky" }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addProductToPlan } = usePlan();

  const accentMap = {
    mint: "border-mint/30 text-mint hover:bg-mint hover:text-ink",
    sky: "border-sky/30 text-sky hover:bg-sky hover:text-ink",
    coral: "border-coral/30 text-coral hover:bg-coral hover:text-ink"
  };

  async function handleAdd() {
    setIsSubmitting(true);

    try {
      await addProductToPlan(product);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <article className="glass-panel group relative overflow-hidden rounded-[1.75rem] p-5 transition duration-300 hover:-translate-y-2 hover:border-white/20">
      <div className="absolute inset-x-10 bottom-6 h-12 rounded-full bg-white/10 blur-2xl transition duration-300 group-hover:opacity-90" />
      <div className="relative flex h-full flex-col">
        <div className="mb-5 overflow-hidden rounded-[1.5rem]">
          <img
            src={product.image}
            alt={product.name}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3 className="font-display text-2xl font-bold text-sand">{product.name}</h3>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white/65">
            {product.goalLabel}
          </span>
        </div>
        <p className="mb-5 text-white/70">{product.description}</p>
        <div className="mb-5 grid grid-cols-3 gap-2 text-center text-sm">
          <div className="rounded-2xl bg-white/5 px-3 py-3">
            <div className="font-semibold text-sand">{product.calories}</div>
            <div className="text-white/55">kcal</div>
          </div>
          <div className="rounded-2xl bg-white/5 px-3 py-3">
            <div className="font-semibold text-sand">{product.protein}g</div>
            <div className="text-white/55">protein</div>
          </div>
          <div className="rounded-2xl bg-white/5 px-3 py-3">
            <div className="font-semibold text-sand">{product.carbs}g</div>
            <div className="text-white/55">carbs</div>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3">
          <p className="text-xl font-bold text-sand">${product.price.toFixed(2)}</p>
          <div className="flex items-center gap-2">
            <Link
              to={`/${product.goal}`}
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white/75 transition hover:border-white/20 hover:text-white"
            >
              Open Goal
            </Link>
            <button
              type="button"
              onClick={handleAdd}
              disabled={isSubmitting}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${accentMap[accent]} disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {isSubmitting ? "Adding..." : "Add to Plan"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
