import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItems = useSelector((state: RootState) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const navLinks = (
    <>
      <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
      <Link to="/#products" onClick={() => setMenuOpen(false)}>Shop</Link>
    </>
  );

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-green-600">
          ShopNow
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks}
        </div>

        <div className="flex items-center gap-5">
          <Link to="/wishlist" aria-label="Wishlist">
            ♡
          </Link>

          <Link to="/cart" className="relative" aria-label="Shopping cart">
            🛒

            {cartCount > 0 && (
              <span className="absolute -top-3 -right-3 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-4 pb-4">
          {navLinks}
        </div>
      )}
    </nav>
  );
}

export default Navbar;