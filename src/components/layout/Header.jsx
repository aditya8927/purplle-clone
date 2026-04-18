import React, { useState } from 'react';
import { Search, Heart, ShoppingCart, User, Smartphone, Gift, MapPin, Menu, Star } from 'lucide-react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Header = ({ onCartClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top Promo Bar */}
      <div className="bg-purplle text-white text-xs py-1.5 px-4 flex justify-between items-center hidden md:flex">
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-1 hover:underline">
            <MapPin size={14} /> Store Locator
          </a>
          <a href="#" className="flex items-center gap-1 hover:underline">
            <Smartphone size={14} /> Download App
          </a>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Gift size={14} /> FLAT Rs. 100 OFF on your first order! Use Code: WELCOME100
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Mobile Hamburger & Logo */}
        <div className="flex items-center gap-3 md:gap-4">
          <button 
            className="lg:hidden text-gray-600 hover:text-purplle"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 cursor-pointer">
              <img 
                src="/assets/purplle_logo.png" 
                alt="Purplle Logo" 
                className="h-10 md:h-14 object-contain"
              />
            </div>
            
            <button className="hidden lg:flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-sm hover:shadow-md transition-all active:scale-95">
              <Star size={12} fill="white" /> JOIN ELITE
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl px-6 hidden md:block">
          <div className="relative">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="w-full bg-gray-100 rounded-full py-2.5 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-purplle-300 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-purplle transition-colors">
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-5 lg:gap-8">
          <button className="flex flex-col items-center text-gray-600 hover:text-purplle transition-colors">
            <Heart size={22} strokeWidth={1.5} />
            <span className="text-[10px] mt-1 hidden lg:block">Wishlist</span>
          </button>
          
          <button className="flex flex-col items-center text-gray-600 hover:text-purplle transition-colors">
            <User size={22} strokeWidth={1.5} />
            <span className="text-[10px] mt-1 hidden lg:block">Profile</span>
          </button>
          
          <button 
            onClick={onCartClick}
            className="flex flex-col items-center text-gray-600 hover:text-purplle transition-colors relative"
          >
            <ShoppingCart size={22} strokeWidth={1.5} />
            <span className="absolute -top-1.5 -right-2 bg-purplle text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              2
            </span>
            <span className="text-[10px] mt-1 hidden lg:block">Cart</span>
          </button>
        </div>
      </div>

      {/* Category Navbar */}
      <Navbar />

      {/* Mobile Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </header>
  );
};

export default Header;
