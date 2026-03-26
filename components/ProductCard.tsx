
import React from 'react';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-indigo-100 transition-all premium-shadow">
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.stock < 5 && (
          <span className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
            Low Stock
          </span>
        )}
      </Link>
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
            {product.category}
          </span>
          <div className="flex items-center text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-semibold ml-1 text-gray-600">{product.rating}</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-gray-900 font-bold text-lg leading-tight group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex justify-between items-center pt-2">
          <span className="text-xl font-black text-gray-900">${product.price.toFixed(2)}</span>
          <button
            onClick={() => onAddToCart(product)}
            className="p-2.5 rounded-xl bg-gray-50 hover:bg-indigo-600 hover:text-white transition-all text-gray-600"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
