// src/components/Product/ProductCard.jsx
import { Link } from "react-router-dom";
import PriceTag from "../Product/PriceTag";
import Rating from "../UI/Rating";
import Badge from "../UI/Badge";

export default function ProductCard({ product }) {
  const { id, name, price, discount, images, rating, reviews } = product;
  return (
    <Link to={`/product/${id}`} className="group block rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white">
      <div className="relative">
        {discount > 0 && (
          <Badge className="absolute top-2 left-2">{Math.round(discount * 100)}% OFF</Badge>
        )}
        <img
          src={images[0]}
          alt={name}
          className="w-full h-48 object-cover group-hover:scale-105 transform transition-transform"
        />
      </div>
      <div className="p-4">
        <h3 className="text-text font-medium truncate mb-1">{name}</h3>
        <PriceTag price={price} discount={discount} />
        <div className="mt-2 flex items-center space-x-1 text-sm">
          <Rating value={rating} />
          <span className="text-muted">({reviews})</span>
        </div>
      </div>
    </Link>
  );
}
