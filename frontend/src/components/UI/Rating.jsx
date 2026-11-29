// src/components/UI/Rating.jsx
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import PropTypes from "prop-types";

export default function Rating({ value = 0, max = 5, className = "" }) {
  const stars = [];
  for (let i = 1; i <= max; i++) {
    if (value >= i) {
      stars.push(<FaStar key={i} className="text-primary" />);
    } else if (value >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} className="text-primary" />);
    } else {
      stars.push(<FaRegStar key={i} className="text-muted" />);
    }
  }
  return <div className={`flex items-center space-x-0.5 ${className}`}>{stars}</div>;
}

Rating.propTypes = {
  value: PropTypes.number,
  max: PropTypes.number,
  className: PropTypes.string,
};
