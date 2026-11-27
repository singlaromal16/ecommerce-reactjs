import { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold text-green-500">
          ShopSphere
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          <a href="/" className="hover:text-green-500">
            Home
          </a>
          <a href="#products" className="hover:text-green-500">
            Shop
          </a>
          <a href="#about" className="hover:text-green-500">
            About
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button aria-label="Search" className="text-xl">
            🔍
          </button>

          <button aria-label="Wishlist" className="text-xl">
            ♡
          </button>

          <button aria-label="Shopping cart" className="text-xl">
            🛒
          </button>

          {/* Mobile Menu */}
          <button
            className="md:hidden text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-4 pb-4">
          <a href="/" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#products" onClick={() => setMenuOpen(false)}>
            Shop
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
