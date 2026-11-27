import { useEffect, useState } from 'react';
import type { Product } from '../types/product';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';

function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <Hero />

      <section id="products" className="max-w-7xl mx-auto px-4 py-16">
        {/* Heading */}
        <div className="mb-10">
          <p className="text-green-600 font-semibold">OUR PRODUCTS</p>

          <h2 className="text-3xl font-bold mt-2">Featured Products</h2>

          <p className="text-gray-500 mt-3">
            Explore our collection of handpicked products.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-16">
            <p className="text-gray-500 animate-pulse">Loading products...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-10">
            <p className="text-red-500">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 text-green-600 underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default HomePage;
