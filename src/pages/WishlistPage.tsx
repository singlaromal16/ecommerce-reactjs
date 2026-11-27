import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { removeFromWishlist } from "../features/wishlist/wishlistSlice";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

function WishlistPage() {
  const dispatch = useDispatch();

  const items = useSelector(
    (state: RootState) => state.wishlist?.items || []
  );

  if (items.length === 0) {
    return (
      <div className="text-center py-24 px-4">
        <h1 className="text-3xl font-bold">Your wishlist is empty</h1>

        <Link
          to="/"
          className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((product) => (
          <div key={product.id} className="border rounded-xl p-4">

            <Link to={`/products/${product.id}`}>
              <img
                src={product.image}
                alt={product.title}
                className="h-52 w-full object-contain"
              />
            </Link>

            <h2 className="font-semibold mt-4 line-clamp-2">
              {product.title}
            </h2>

            <p className="font-bold mt-3">
              ${product.price.toFixed(2)}
            </p>

            <button
              onClick={() => dispatch(addToCart(product))}
              className="w-full bg-green-600 text-white py-2 rounded-lg mt-4"
            >
              Add to Cart
            </button>

            <button
              onClick={() => dispatch(removeFromWishlist(product.id))}
              className="w-full border border-red-500 text-red-500 py-2 rounded-lg mt-2"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WishlistPage;