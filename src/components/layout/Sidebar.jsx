import React from 'react';
import { X, ChevronRight, User } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    "Shop Categories", 
    "Brands", 
    "Offers", 
    "New Arrivals", 
    "Splurge", 
    "Magazine", 
    "Elite Offers"
  ];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar Drawer */}
      <div 
        className={`fixed inset-y-0 left-0 w-80 max-w-[80vw] bg-white z-[60] transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Header */}
        <div className="bg-purplle text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <User size={20} />
            </div>
            <div>
              <p className="font-bold text-sm">Hello, Beautiful</p>
              <p className="text-xs text-purplle-100">Login / Register</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-2">
          <ul className="space-y-1">
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <a 
                  href="#" 
                  className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 text-gray-800 text-sm font-medium border-b border-gray-50"
                >
                  {item}
                  <ChevronRight size={16} className="text-gray-400" />
                </a>
              </li>
            ))}
          </ul>

          <div className="px-6 py-6 mt-4 border-t border-gray-100">
            <h4 className="text-xs font-bold text-gray-500 uppercase mb-4">Need Help?</h4>
            <ul className="space-y-4 text-sm text-gray-700">
              <li><a href="#" className="hover:text-purplle">Contact Us</a></li>
              <li><a href="#" className="hover:text-purplle">FAQ</a></li>
              <li><a href="#" className="hover:text-purplle">Track Order</a></li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
