// src/components/Home/TrendingCarousel.jsx
import { useState } from "react";
import ProductCard from "../Product/ProductCard";

export default function TrendingCarousel({ products }) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4; // responsive handling via CSS later

  const next = () => {
    setStartIndex((prev) => (prev + visibleCount) % products.length);
  };
  const prev = () => {
    setStartIndex((prev) => (prev - visibleCount + products.length) % products.length);
  };

  const slice = [];
  for (let i = 0; i < visibleCount; i++) {
    slice.push(products[(startIndex + i) % products.length]);
  }

  return (
    <section className="my-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-primary">Trending</h2>
        <div className="flex gap-2">
          <button onClick={prev} className="p-2 rounded-full bg-muted hover:bg-muted/80 transition">
            ◀
          </button>
          <button onClick={next} className="p-2 rounded-full bg-muted hover:bg-muted/80 transition">
            ▶
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {slice.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
