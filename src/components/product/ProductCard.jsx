import React from 'react';
import { Heart, Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg p-3 hover:shadow-lg transition-shadow duration-300 relative group border border-gray-100 flex flex-col h-full cursor-pointer">
      {/* Wishlist Button */}
      <button className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center text-gray-400 hover:text-purplle hover:bg-white shadow-sm transition-all">
        <Heart size={18} strokeWidth={2} />
      </button>

      {/* Discount Badge */}
      {product.discount > 0 && (
        <div className="absolute top-3 left-3 z-10 bg-purplle text-white text-[10px] font-bold px-2 py-1 rounded-sm">
          {product.discount}% OFF
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-square w-full mb-3 overflow-hidden rounded-md bg-gray-50 flex items-center justify-center">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-grow">
        <h3 className="text-sm text-gray-800 font-medium line-clamp-2 leading-snug mb-1">
          {product.title}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center bg-green-600 text-white px-1.5 py-0.5 rounded-sm text-[10px] font-bold">
            {product.rating} <Star size={10} className="ml-0.5" fill="currentColor" />
          </div>
          <span className="text-[11px] text-gray-500">({product.reviews})</span>
        </div>
        
        {/* Spacer to push pricing to bottom */}
        <div className="flex-grow"></div>

        {/* Pricing */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-base font-bold text-gray-900">₹{product.price}</span>
          {product.mrp && product.mrp > product.price && (
            <span className="text-xs text-gray-500 line-through">₹{product.mrp}</span>
          )}
        </div>
      </div>

      {/* Add to Cart Button */}
      <button className="w-full py-2 bg-white border border-purplle text-purplle hover:bg-purplle hover:text-white rounded-md text-sm font-semibold transition-colors mt-auto">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
