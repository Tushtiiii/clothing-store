// src/components/Home/Hero.jsx
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-bg text-center py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/5" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-semibold text-primary">
          Celebrate Every Moment
        </h1>
        <p className="text-lg text-text max-w-xl">
          Elegant Indian women’s fashion crafted with love. Discover sarees, gowns, and accessories.
        </p>
        <Link
          to="/products"
          className="bg-primary text-white rounded-lg px-6 py-3 font-medium hover:bg-primary/90 transition"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
