// src/components/Layout/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-bg border-t border-muted py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6 text-text">
        {/* Column 1 – Brand */}
        <div>
          <h3 className="text-primary font-semibold mb-2">Ladies Clothing</h3>
          <p className="text-sm">Premium Indian women’s fashion. Curated for elegance.</p>
        </div>
        {/* Column 2 – Links */}
        <div>
          <h4 className="font-medium mb-2">Company</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:text-primary transition">About Us</a></li>
            <li><a href="#" className="hover:text-primary transition">Careers</a></li>
            <li><a href="#" className="hover:text-primary transition">Blog</a></li>
          </ul>
        </div>
        {/* Column 3 – Help */}
        <div>
          <h4 className="font-medium mb-2">Help</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:text-primary transition">Contact</a></li>
            <li><a href="#" className="hover:text-primary transition">FAQ</a></li>
            <li><a href="#" className="hover:text-primary transition">Shipping & Returns</a></li>
          </ul>
        </div>
        {/* Column 4 – Newsletter */}
        <div>
          <h4 className="font-medium mb-2">Stay Updated</h4>
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="rounded-lg border border-muted bg-white py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button type="submit" className="bg-primary text-white rounded-lg py-2 hover:bg-primary/90 transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="mt-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} Ladies Clothing Store. All rights reserved.
      </div>
    </footer>
  );
}
