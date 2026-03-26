
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User as UserIcon, Search, Menu, Package, X, LogOut, ArrowRight } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  cartCount: number;
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, user, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchTerm.trim())}`);
      setIsSearchOpen(false);
      setSearchTerm('');
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform shadow-lg shadow-indigo-200">
                <Package className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-gray-900">
                SCALE<span className="text-indigo-600">CRAZE</span>
              </span>
            </Link>

            {/* Desktop Nav - Centered */}
            <div className="hidden md:flex items-center space-x-1">
              {[
                { name: 'Home', path: '/' },
                { name: 'Shop All', path: '/shop' },
                { name: 'Trains', path: '/shop?cat=HO%20Trains' },
                { name: 'Cars', path: '/shop?cat=Die-cast%20Cars' },
                { name: 'RC', path: '/shop?cat=RC%20Cars' }
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/50 rounded-xl transition-all"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
              >
                <Search className="w-5 h-5" />
              </button>
              
              <div className="hidden sm:flex items-center">
                {user ? (
                  <div className="flex items-center space-x-2 pl-2">
                    <div className="text-right hidden lg:block mr-2">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-0.5">Account</p>
                      <p className="text-xs font-bold text-gray-900 truncate max-w-[120px]">{user.email || user.phone}</p>
                    </div>
                    <button 
                      onClick={onLogout}
                      className="p-2.5 bg-gray-50 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all border border-gray-100"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/auth" 
                    className="flex items-center space-x-2 px-4 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-all shadow-md"
                  >
                    <UserIcon className="w-4 h-4" />
                    <span>Log In</span>
                  </Link>
                )}
              </div>

              <Link to="/cart" className="relative p-2.5 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-indigo-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button 
                className="md:hidden p-2.5 text-gray-600 hover:bg-gray-50 rounded-xl"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Search Overlay */}
        {isSearchOpen && (
          <div className="absolute inset-0 z-50 bg-white animate-in fade-in slide-in-from-top duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center">
              <form onSubmit={handleSearch} className="flex-1 flex items-center">
                <Search className="w-6 h-6 text-gray-400 mr-4" />
                <input
                  autoFocus
                  type="text"
                  placeholder="What masterpiece are you looking for?"
                  className="flex-1 text-xl font-bold text-gray-900 outline-none placeholder-gray-300"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </form>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="ml-4 p-2 text-gray-400 hover:text-gray-900 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-gray-900/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}>
          <div 
            className="absolute top-0 right-0 w-80 h-full bg-white p-8 animate-in slide-in-from-right duration-500 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-xl font-black tracking-tighter">NAVIGATE</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-gray-50 rounded-xl transition-all">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col space-y-2">
              {[
                { name: 'Home', path: '/' },
                { name: 'Shop All', path: '/shop' },
                { name: 'HO Scale Trains', path: '/shop?cat=HO%20Trains' },
                { name: 'Die-cast Cars', path: '/shop?cat=Die-cast%20Cars' },
                { name: 'RC Racing', path: '/shop?cat=RC%20Cars' },
                { name: 'Diorama Kits', path: '/shop?cat=Dioramas' }
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between group p-4 rounded-2xl hover:bg-indigo-50 transition-all"
                >
                  <span className="text-lg font-bold text-gray-900 group-hover:text-indigo-600">{link.name}</span>
                  <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-indigo-600 transition-colors" />
                </Link>
              ))}
            </div>

            <div className="mt-auto pt-12">
              {user ? (
                <button 
                  onClick={() => { onLogout(); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center space-x-3 p-4 bg-red-50 text-red-600 rounded-2xl font-bold transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <Link 
                  to="/auth" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center p-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 transition-all"
                >
                  Log In / Join
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
