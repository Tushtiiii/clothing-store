// src/components/UI/Button.jsx
import PropTypes from "prop-types";
import { clsx } from "clsx";

const baseClasses = "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";

const variants = {
  primary: "bg-primary text-white hover:bg-primary/90 focus:ring-primary",
  secondary: "bg-muted text-text hover:bg-muted/80 focus:ring-primary",
  ghost: "bg-transparent text-primary hover:bg-accent/30 focus:ring-primary",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

export default function Button({ children, variant = "primary", size = "md", className, ...rest }) {
  return (
    <button
      className={clsx(baseClasses, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(["primary", "secondary", "ghost"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  className: PropTypes.string,
};
