// src/components/Home/CategoryCard.jsx
import { Link } from "react-router-dom";

export default function CategoryCard({ title, image, link }) {
  return (
    <Link to={link} className="group block rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <img src={image} alt={title} className="w-full h-48 object-cover group-hover:scale-105 transform transition-transform" />
      <div className="bg-white p-4 text-center">
        <h3 className="text-primary font-medium">{title}</h3>
      </div>
    </Link>
  );
}
