import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition duration-300">
      {/* Product Image */}
      <div className="bg-gray-50 p-6 h-64 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="p-4">
        <p className="text-sm text-green-600 capitalize mb-2">
          {product.category}
        </p>

        <h3 className="font-semibold text-gray-800 line-clamp-2 min-h-12">
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>

          <span className="text-sm text-yellow-600">
            ⭐ {product.rating.rate}
          </span>
        </div>

        <p className="text-xs text-gray-500 mt-1">
          {product.rating.count} reviews
        </p>

        <button className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
