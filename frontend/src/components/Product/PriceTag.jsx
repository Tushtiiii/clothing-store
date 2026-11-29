// src/components/Product/PriceTag.jsx
export default function PriceTag({ price, discount = 0 }) {
  const discountedPrice = Math.round(price * (1 - discount));
  if (discount > 0) {
    return (
      <div className="flex items-center space-x-2">
        <span className="line-through text-muted text-sm">₹{price.toLocaleString()}</span>
        <span className="text-primary font-semibold">₹{discountedPrice.toLocaleString()}</span>
        <span className="bg-primary text-white text-xs px-1.5 py-0.5 rounded-full">{Math.round(discount * 100)}% off</span>
      </div>
    );
  }
  return <span className="text-primary font-semibold">₹{price.toLocaleString()}</span>;
}
