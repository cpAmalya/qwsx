
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';
import { ShoppingCart, Star, ShieldCheck, Truck, RefreshCcw, Info } from 'lucide-react';
import { getHobbyInsight } from '../services/geminiService';

interface ProductDetailProps {
  onAddToCart: (p: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS.find((p) => p.id === id);
  const [insight, setInsight] = useState<string>('Loading expert insight...');
  const [loadingInsight, setLoadingInsight] = useState(true);

  useEffect(() => {
    if (product) {
      setLoadingInsight(true);
      getHobbyInsight(product.name, product.category).then((res) => {
        setInsight(res);
        setLoadingInsight(false);
      });
    }
  }, [product]);

  const handleBuyNow = () => {
    if (product) {
      onAddToCart(product);
      navigate('/checkout');
    }
  };

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found.</h2>
        <Link to="/shop" className="text-indigo-600 hover:underline mt-4 inline-block">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Section */}
        <div className="space-y-6">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 premium-shadow border border-gray-100">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
             {[1,2,3,4].map(i => (
               <div key={i} className="aspect-square rounded-xl bg-gray-100 overflow-hidden cursor-pointer hover:ring-2 hover:ring-indigo-600 transition-all">
                  <img src={`https://picsum.photos/seed/detail${i}/200/200`} className="w-full h-full object-cover" />
               </div>
             ))}
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col">
          <div className="space-y-4 mb-8">
            <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-black rounded-full uppercase tracking-wider">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 fill-current ${i >= Math.floor(product.rating) ? 'text-gray-200' : ''}`} />
                ))}
                <span className="ml-2 text-sm font-bold text-gray-900">{product.rating}</span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-500 font-medium">{product.reviews} Customer Reviews</span>
            </div>
            <p className="text-3xl font-black text-indigo-600">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          {/* AI Insight Box */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 mb-8 relative overflow-hidden group">
            <div className="flex items-start space-x-4">
               <div className="bg-indigo-600 p-2 rounded-lg text-white">
                  <Info className="w-5 h-5" />
               </div>
               <div>
                  <h4 className="font-bold text-indigo-900 text-sm mb-1 uppercase tracking-wider flex items-center">
                    Hobbyist Insight <span className="ml-2 text-[10px] bg-indigo-600 text-white px-1.5 py-0.5 rounded">AI</span>
                  </h4>
                  <p className={`text-indigo-800 text-sm italic ${loadingInsight ? 'animate-pulse' : ''}`}>
                    "{insight}"
                  </p>
               </div>
            </div>
            <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity">
               <Info className="w-16 h-16" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
             <div className="flex items-center p-4 bg-gray-50 rounded-xl space-x-3">
                <Truck className="w-5 h-5 text-gray-400" />
                <span className="text-xs font-bold text-gray-700">Free Shipping on orders $1500+</span>
             </div>
             <div className="flex items-center p-4 bg-gray-50 rounded-xl space-x-3">
                <RefreshCcw className="w-5 h-5 text-gray-400" />
                <span className="text-xs font-bold text-gray-700">30-Day Collector Return</span>
             </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => onAddToCart(product)}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold flex items-center justify-center transition-all transform hover:scale-[1.02]"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </button>
            <button 
              onClick={handleBuyNow}
              className="flex-1 bg-white border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02]"
            >
              Buy Now
            </button>
          </div>
          
          <div className="mt-8 flex items-center space-x-2 text-xs text-gray-400">
             <ShieldCheck className="w-4 h-4" />
             <span>Secure Checkout & Authentication Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
