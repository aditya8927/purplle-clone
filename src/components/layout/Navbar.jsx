import React from 'react';

const Navbar = () => {
  const categories = [
    "SHOP CATEGORIES", "BRANDS", "OFFERS", "NEW", "SPLURGE", "MAGAZINE", "ELITE OFFERS"
  ];

  return (
    <nav className="border-t border-gray-100 hidden md:block bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex items-center justify-between py-2.5 overflow-x-auto no-scrollbar">
          {categories.map((category, index) => (
            <li key={index} className="flex-shrink-0">
              <a 
                href="#" 
                className={`text-sm font-semibold tracking-wide hover:text-purplle transition-colors ${index === 0 ? 'text-purplle' : 'text-gray-700'}`}
              >
                {category}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
