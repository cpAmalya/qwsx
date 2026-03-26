
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Product, CartItem, User } from './types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Auth from './pages/Auth';
import Checkout from './pages/Checkout';
import { Instagram, Twitter, Facebook, Package, ChevronRight } from 'lucide-react';
import { CATEGORIES } from './constants';

const CategoryStrip = () => {
  const location = useLocation();
  // Don't show on auth or checkout pages to keep them focused
  if (['/auth', '/checkout'].includes(location.pathname)) return null;

  return (
    <div className="bg-white border-b border-gray-100 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-8 py-3 whitespace-nowrap">
          <Link to="/shop" className="text-[11px] font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700 flex items-center shrink-0">
            Shop All <ChevronRight className="w-3 h-3 ml-1" />
          </Link>
          <div className="h-4 w-px bg-gray-200 shrink-0"></div>
          {CATEGORIES.map(cat => (
            <Link 
              key={cat} 
              to={`/shop?cat=${encodeURIComponent(cat)}`}
              className="text-[11px] font-bold uppercase tracking-wider text-gray-500 hover:text-indigo-600 transition-colors shrink-0"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleLogin = (emailOrPhone: string) => {
    setUser({
      email: emailOrPhone.includes('@') ? emailOrPhone : '',
      phone: !emailOrPhone.includes('@') ? emailOrPhone : '',
      isVerified: true
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const Footer = () => (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Package className="text-indigo-500 w-8 h-8" />
              <span className="text-2xl font-black tracking-tighter">
                SCALE<span className="text-indigo-500">CRAZE</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Curating the world's most precise scale models and hobbyist gear. For those who demand realism in every millimeter.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/shop" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Best Sellers</Link></li>
              <li><Link to="/shop?cat=Dioramas" className="hover:text-white transition-colors">Diorama Kits</Link></li>
              <li><Link to="/shop?cat=Terrariums" className="hover:text-white transition-colors">Glass Terrariums</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refunds & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Scale Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Get first access to limited releases.</p>
            <form className="flex">
              <input
                placeholder="Email address"
                className="bg-gray-800 border-none rounded-l-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 w-full"
              />
              <button className="bg-indigo-600 px-4 py-3 rounded-r-xl font-bold hover:bg-indigo-700 transition-all">Join</button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© 2024 ScaleCraze Inc. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)} user={user} onLogout={handleLogout} />
        <CategoryStrip />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
            <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} />} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
            <Route path="/cart" element={<Cart items={cart} onUpdateQty={updateCartQty} onRemove={removeFromCart} />} />
            <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
            <Route path="/checkout" element={<Checkout cartItems={cart} onClearCart={handleClearCart} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
