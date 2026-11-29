// src/components/Layout/Header.jsx
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-bg border-b border-muted shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src="/src/assets/hero.png" alt="Ladies Clothing Store" className="h-8 w-auto" />
          <span className="text-2xl font-semibold text-primary">Ladies Clothing</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="text-text hover:text-primary transition">Home</Link>
          <Link to="/shop" className="text-text hover:text-primary transition">Shop</Link>
          <Link to="/about" className="text-text hover:text-primary transition">About</Link>
          <Link to="/contact" className="text-text hover:text-primary transition">Contact</Link>
        </nav>

        {/* Search bar */}
        <div className="hidden md:block flex-1 mx-4">
          <input
            type="text"
            placeholder="Search for dresses, sarees…"
            className="w-full rounded-lg border border-muted bg-white py-2 px-4 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md text-text hover:bg-muted"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {/* Simple hamburger */}
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-bg border-t border-muted">
          <nav className="px-2 pt-2 pb-4 space-y-1">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-text hover:bg-muted" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link to="/shop" className="block px-3 py-2 rounded-md text-base font-medium text-text hover:bg-muted" onClick={() => setMobileMenuOpen(false)}>
              Shop
            </Link>
            <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-text hover:bg-muted" onClick={() => setMobileMenuOpen(false)}>
              About
            </Link>
            <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-text hover:bg-muted" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </Link>
            <input
              type="text"
              placeholder="Search…"
              className="w-full mt-2 rounded-lg border border-muted bg-white py-2 px-4 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </nav>
        </div>
      )}
    </header>
  );
}
