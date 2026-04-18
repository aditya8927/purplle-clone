import React, { useState } from 'react';
import Header from './components/layout/Header';
import HeroCarousel from './components/home/HeroCarousel';
import ProductSection from './components/product/ProductSection';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Mock Data
  const bestsellers = [
    {
      id: 1,
      title: "Good Vibes Rose Hip Radiant Glow Face Serum 10 ml",
      image: "/assets/product_serum.png",
      price: 199,
      mrp: 240,
      discount: 17,
      rating: 4.3,
      reviews: "15.4K"
    },
    {
      id: 2,
      title: "Lakme Lumi Skin Cream, Face Cream with Makeup Finish",
      image: "/assets/product_cream.png",
      price: 299,
      mrp: 299,
      discount: 0,
      rating: 4.1,
      reviews: "4.2K"
    },
    {
      id: 3,
      title: "Maybelline New York Fit Me Matte+Poreless Liquid Foundation",
      image: "/assets/product_serum.png",
      price: 549,
      mrp: 699,
      discount: 21,
      rating: 4.5,
      reviews: "28.1K"
    },
    {
      id: 4,
      title: "Plum Green Tea Pore Cleansing Face Wash",
      image: "/assets/product_lipstick.png",
      price: 345,
      mrp: 345,
      discount: 0,
      rating: 4.4,
      reviews: "11.2K"
    },
    {
      id: 5,
      title: "Swiss Beauty Professional Face Makeup Liquid Concealer",
      image: "/assets/product_serum.png",
      price: 194,
      mrp: 229,
      discount: 15,
      rating: 4.2,
      reviews: "8.9K"
    },
    {
      id: 6,
      title: "Biotique Bio Papaya Revitalizing Tan Removal Scrub",
      image: "/assets/product_cream.png",
      price: 139,
      mrp: 199,
      discount: 30,
      rating: 4.3,
      reviews: "12.5K"
    }
  ];

  const newArrivals = [
    {
      id: 7,
      title: "Minimalist 10% Vitamin C Face Serum for Glowing Skin",
      image: "/assets/product_cream.png",
      price: 664,
      mrp: 699,
      discount: 5,
      rating: 4.6,
      reviews: "2.1K"
    },
    {
      id: 8,
      title: "Dot & Key Ceramides & Hyaluronic Skin Barrier Repair Cream",
      image: "/assets/product_serum.png",
      price: 355,
      mrp: 395,
      discount: 10,
      rating: 4.5,
      reviews: "1.8K"
    },
    {
      id: 9,
      title: "Sugar Cosmetics Smudge Me Not Liquid Lipstick",
      image: "/assets/product_lipstick.png",
      price: 499,
      mrp: 499,
      discount: 0,
      rating: 4.0,
      reviews: "9.5K"
    },
    {
      id: 10,
      title: "Faces Canada Weightless Matte Finish Lipstick",
      image: "/assets/product_serum.png",
      price: 224,
      mrp: 299,
      discount: 25,
      rating: 4.1,
      reviews: "6.3K"
    },
    {
      id: 11,
      title: "Colorbar Velvet Matte Lipstick",
      image: "/assets/product_cream.png",
      price: 275,
      mrp: 350,
      discount: 21,
      rating: 4.2,
      reviews: "4.7K"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/50 font-sans">
      <Header onCartClick={() => setIsCartOpen(true)} />
      
      <main className="flex-grow">
        <HeroCarousel />
        
        <div className="py-4">
          <ProductSection 
            title="Bestsellers" 
            products={bestsellers} 
            viewAllLink="#" 
          />
        </div>

        {/* Promotional Banner */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <img 
            src="/assets/hero_banner.png" 
            alt="Promotional Banner"
            className="w-full h-auto rounded-lg shadow-sm"
          />
        </div>
        
        <div className="py-4">
          <ProductSection 
            title="New Arrivals" 
            products={newArrivals} 
            viewAllLink="#" 
          />
        </div>
      </main>

      <Footer />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </div>
  );
}

export default App;
