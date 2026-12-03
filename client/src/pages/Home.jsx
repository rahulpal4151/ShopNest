import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ShoppingBag, ArrowRight, Loader2, Sparkles } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json().catch(() => null);
        if (!res.ok) {
          throw new Error(data?.message || 'Products are unavailable. Check the backend and database connection.');
        }
        setProducts(Array.isArray(data) ? data.slice(0, 4) : []);
      } catch (error) {
        console.error('Failed to fetch featured products:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] px-4 py-10 text-white sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#18181b] via-zinc-900 to-[#09090b] px-6 py-16 text-center shadow-[0_10px_40px_rgba(0,0,0,0.5)] sm:py-24">
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500">
              <Sparkles className="h-3.5 w-3.5" /> Next-Gen E-Commerce
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl [text-shadow:0_4px_20px_rgba(0,0,0,0.8)]">
              Welcome to <span className="text-orange-500">ShopNest</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-300">
              Discover curated premium products at unbeatable prices, engineered for speed and built for modern lifestyles.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:bg-orange-600 hover:shadow-orange-500/40 hover:-translate-y-0.5"
              >
                <ShoppingBag className="h-5 w-5" />
                Explore Shop
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="space-y-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-white/5 pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-orange-500">
                Handpicked Collection
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Featured Products
              </h2>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 transition-colors hover:text-orange-400"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
              <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
              <p className="mt-4 text-sm font-medium">Loading featured picks...</p>
            </div>
          ) : error ? (
            <div role="alert" className="rounded-2xl border border-red-900/50 bg-red-950/20 py-8 text-center text-red-300">
              {error}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20 py-16 text-center text-zinc-500">
              No featured products available at the moment.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

export default Home;
