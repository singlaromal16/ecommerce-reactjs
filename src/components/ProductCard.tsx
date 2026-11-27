import type { Product } from "../types/product";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";
import type { RootState } from "../store/store";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch();

  const isWishlisted = useSelector((state: RootState) =>
    state.wishlist?.items?.some((item) => item.id === product.id)
  );

  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition">

      <div className="bg-gray-50 p-6 h-64 flex items-center justify-center relative">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-52 w-full object-contain"
          />
        </Link>

        <button
          onClick={() => dispatch(toggleWishlist(product))}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 text-2xl"
        >
          {isWishlisted ? "♥" : "♡"}
        </button>
      </div>

      <div className="p-4">
        <p className="text-sm text-green-600 capitalize mb-2">
          {product.category}
        </p>

        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-800 line-clamp-2 min-h-12 hover:text-green-600">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold">
            ${product.price.toFixed(2)}
          </span>

          <span className="text-sm text-yellow-600">
            ⭐ {product.rating.rate}
          </span>
        </div>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;