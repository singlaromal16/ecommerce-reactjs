import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Product } from "../types/product";
import { getProducts } from "../services/productService";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const products = await getProducts();
        const found = products.find((p) => p.id === Number(id));

        if (!found) {
          setError("Product not found.");
          return;
        }

        setProduct(found);
      } catch {
        setError("Unable to load product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="p-10 text-center">Loading product...</div>;
  }

  if (error || !product) {
    return <div className="p-10 text-center">{error}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-12">

      {/* Product Image */}
      <div className="bg-gray-50 rounded-2xl p-10 flex justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-[500px] w-full object-contain"
        />
      </div>

      {/* Product Info */}
      <div>
        <p className="text-indigo-600 capitalize mb-3">
          {product.category}
        </p>

        <h1 className="text-3xl font-bold text-gray-900">
          {product.title}
        </h1>

        <p className="mt-4 text-yellow-600">
          ⭐ {product.rating.rate} ({product.rating.count} reviews)
        </p>

        <p className="text-3xl font-bold mt-6">
          ${product.price.toFixed(2)}
        </p>

        <p className="text-gray-600 leading-relaxed mt-6">
          {product.description}
        </p>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="mt-8 bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetailsPage;