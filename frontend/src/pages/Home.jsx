// src/pages/Home.jsx
import Hero from "../components/Home/Hero";
import CategoryCard from "../components/Home/CategoryCard";
import DiscountBanner from "../components/Home/DiscountBanner";
import TrendingCarousel from "../components/Home/TrendingCarousel";
import NewArrivals from "../components/Home/NewArrivals";
import products from "../data/products.json";

// Simple mock categories – reuse the hero image as placeholder
const categories = [
  { title: "Sarees", image: "/src/assets/hero.png", link: "/shop?category=saree" },
  { title: "Lehenga", image: "/src/assets/hero.png", link: "/shop?category=lehenga" },
  { title: "Anarkali", image: "/src/assets/hero.png", link: "/shop?category=anarkali" },
  { title: "Accessories", image: "/src/assets/hero.png", link: "/shop?category=accessories" },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <Hero />

      {/* Categories */}
      <section className="my-8">
        <h2 className="text-2xl font-semibold text-primary mb-4 text-center">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.title} {...cat} />
          ))}
        </div>
      </section>

      <DiscountBanner />

      {/* Trending – use first 8 items as demo */}
      <TrendingCarousel products={products.slice(0, 8)} />

      {/* New Arrivals – also first 8 for now */}
      <NewArrivals products={products.slice(0, 8)} />
    </div>
  );
}
