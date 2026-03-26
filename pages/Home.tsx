
import React from 'react';
import Carousel from '../components/Carousel';
import { CATEGORIES, MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HomeProps {
  onAddToCart: (p: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onAddToCart }) => {
  const featured = MOCK_PRODUCTS.filter(p => p.featured);

  return (
    <div className="space-y-20 pb-20">
      <Carousel />

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Hobby Specialist Collections</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Explore curated selections for every scale enthusiast.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/shop?cat=${encodeURIComponent(cat)}`}
              className="group relative h-40 rounded-2xl overflow-hidden bg-gray-200"
            >
              <img
                src={`https://picsum.photos/seed/${cat.replace(' ', '')}/400/400`}
                alt={cat}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-4 text-center">
                <span className="text-white font-bold text-sm leading-tight">{cat}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="flex items-center text-indigo-600 font-bold text-sm mb-2">
                <Sparkles className="w-4 h-4 mr-2" />
                <span>LIMITED RELEASES</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">Featured Masterpieces</h2>
            </div>
            <Link to="/shop" className="hidden md:flex items-center text-indigo-600 font-bold hover:underline">
              View All <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Ethos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-900 rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Built for the Obsessed.</h2>
            <p className="text-indigo-100 text-lg mb-8">
              At ScaleCraze, we believe that realism is in the details. Every piece we curate is selected for its engineering excellence, historical accuracy, and aesthetic beauty.
            </p>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-white text-3xl font-black">15k+</div>
                <div className="text-indigo-300 text-sm">Hobbyists</div>
              </div>
              <div>
                <div className="text-white text-3xl font-black">1200+</div>
                <div className="text-indigo-300 text-sm">Products</div>
              </div>
              <div>
                <div className="text-white text-3xl font-black">48h</div>
                <div className="text-indigo-300 text-sm">Ship Time</div>
              </div>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden lg:block">
             <img src="https://picsum.photos/seed/ethos/600/800" className="h-full w-full object-cover opacity-50" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
