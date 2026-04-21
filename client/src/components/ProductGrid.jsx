import ProductCard from "./ProductCard";

export default function ProductGrid({ products, accent }) {
  if (!products.length) {
    return (
      <div className="glass-panel rounded-[1.75rem] p-8 text-center text-white/65">
        No products matched this goal.
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} accent={accent} />
      ))}
    </div>
  );
}
