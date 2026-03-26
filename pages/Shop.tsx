
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface ShopProps {
  onAddToCart: (p: Product) => void;
}

const Shop: React.FC<ShopProps> = ({ onAddToCart }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const catFilter = searchParams.get('cat');
  const queryFilter = searchParams.get('q');
  
  const [searchTerm, setSearchTerm] = useState(queryFilter || '');
  const [priceRange, setPriceRange] = useState(1000);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (queryFilter) {
      setSearchTerm(queryFilter);
    } else if (!searchParams.get('q')) {
      setSearchTerm('');
    }
  }, [queryFilter, searchParams]);

  const filteredProducts = MOCK_PRODUCTS.filter((p) => {
    const matchesCat = catFilter ? p.category === catFilter : true;
    const matchesSearch = searchTerm.trim() 
      ? p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    const matchesPrice = p.price <= priceRange;
    return matchesCat && matchesSearch && matchesPrice;
  });

  const clearFilters = () => {
    setSearchParams({});
    setSearchTerm('');
    setPriceRange(1000);
  };

  const handleCategoryClick = (cat: string | null) => {
    const params: any = {};
    if (cat) params.cat = cat;
    if (searchTerm) params.q = searchTerm;
    setSearchParams(params);
    setIsMobileFiltersOpen(false);
  };

  const SidebarContent = () => (
    <div className="space-y-12">
      {/* Categories Section */}
      <section>
        <h3 className="text-sm font-black text-gray-900 uppercase tracking-[0.05em] mb-6">CATEGORIES</h3>
        <div className="flex flex-col space-y-1">
          <button
            onClick={() => handleCategoryClick(null)}
            className={`text-left px-5 py-2.5 rounded-lg text-[15px] font-bold transition-all ${
              !catFilter 
                ? 'bg-[#5850ec] text-white' 
                : 'text-[#4b5563] hover:text-[#5850ec]'
            }`}
          >
            All Collections
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`text-left px-5 py-2.5 rounded-lg text-[15px] font-medium transition-all ${
                catFilter === cat 
                  ? 'bg-[#5850ec] text-white font-bold' 
                  : 'text-[#4b5563] hover:text-[#5850ec]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Price Range Section */}
      <section>
        <h3 className="text-sm font-black text-gray-900 uppercase tracking-[0.05em] mb-6">PRICE RANGE</h3>
        <div className="px-1">
          <input
            type="range"
            min="0"
            max="1000"
            step="50"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full h-2 bg-[#5850ec]/20 rounded-lg appearance-none cursor-pointer accent-[#5850ec]"
          />
          <div className="flex justify-between mt-3 text-sm font-bold text-[#6b7280]">
            <span>$0</span>
            <span>$1000</span>
          </div>
          <div className="mt-2 text-center">
            <span className="text-xs font-black text-[#5850ec] bg-indigo-50 px-2 py-1 rounded">Up to ${priceRange}</span>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Top Filter Bar - Horizontal display on top of the product area */}
      <div className="sticky top-20 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6 overflow-x-auto no-scrollbar pb-1 md:pb-0">
               <button 
                onClick={() => setIsMobileFiltersOpen(true)}
                className="lg:hidden flex items-center space-x-2 px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-bold text-gray-700"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters</span>
              </button>
              
              <div className="hidden lg:flex items-center space-x-2">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">Quick:</span>
                <button 
                  onClick={() => handleCategoryClick(null)}
                  className={`text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full transition-all ${!catFilter ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >
                  All
                </button>
                {CATEGORIES.slice(0, 4).map(cat => (
                  <button 
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${catFilter === cat ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600/10 text-sm font-bold"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-56 shrink-0">
            <SidebarContent />
          </aside>

          {/* Product Grid Area */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl font-black text-gray-900 tracking-tight">
                {catFilter || 'All Products'}
              </h1>
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase">
                <span>Showing {filteredProducts.length} results</span>
                {(catFilter || searchTerm || priceRange < 1000) && (
                  <button onClick={clearFilters} className="text-indigo-600 hover:underline">Clear Filters</button>
                )}
              </div>
            </div>
            
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 bg-gray-50 rounded-3xl border border-gray-100">
                <Search className="w-12 h-12 text-gray-200 mb-4" />
                <h3 className="text-lg font-black text-gray-900">No matches found</h3>
                <p className="text-gray-400 text-sm mt-1">Try different keywords or filters.</p>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileFiltersOpen(false)}></div>
          <div className="absolute top-0 left-0 w-72 h-full bg-white p-8 shadow-2xl animate-in slide-in-from-left duration-300 overflow-y-auto">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-lg font-black text-gray-900">Filters</h2>
              <button onClick={() => setIsMobileFiltersOpen(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
