// src/components/Home/DiscountBanner.jsx
export default function DiscountBanner() {
  return (
    <section className="relative bg-pink-100 text-center py-8 my-8 rounded-lg overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/5" aria-hidden="true" />
      <h2 className="relative z-10 text-3xl font-semibold text-primary">
        Exclusive Offer: Up to 30% Off on Select Collections!
      </h2>
      <p className="relative z-10 text-text mt-2 max-w-xl mx-auto">
        Use code <span className="font-mono bg-primary text-white px-2 py-1 rounded">LADIES30</span> at checkout. Limited time only.
      </p>
    </section>
  );
}
