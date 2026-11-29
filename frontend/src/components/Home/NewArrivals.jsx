// src/components/Home/NewArrivals.jsx
import ProductCard from "../Product/ProductCard";

export default function NewArrivals({ products }) {
  return (
    <section className="my-8">
      <h2 className="text-2xl font-semibold text-primary mb-4">New Arrivals</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
