import React from 'react';
import { X, Trash2, ShoppingBag, ShieldCheck } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose }) => {
  // Mock cart items
  const cartItems = [
    {
      id: 1,
      title: "Maybelline New York Fit Me Matte+Poreless Liquid Foundation",
      image: "/assets/product_serum.png",
      price: 549,
      mrp: 699,
      qty: 1
    },
    {
      id: 2,
      title: "Lakme Lumi Skin Cream",
      image: "/assets/product_cream.png",
      price: 299,
      mrp: 299,
      qty: 1
    }
  ];

  const totalMRP = cartItems.reduce((acc, item) => acc + item.mrp * item.qty, 0);
  const totalDiscount = cartItems.reduce((acc, item) => acc + (item.mrp - item.price) * item.qty, 0);
  const totalAmount = totalMRP - totalDiscount;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
        <div className="w-full h-full flex flex-col bg-gray-50 shadow-2xl transform transition-transform duration-300 translate-x-0">
          
          {/* Header */}
          <div className="px-4 py-4 bg-white border-b border-gray-200 flex items-center justify-between sticky top-0 z-10">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <ShoppingBag size={20} className="text-purplle" />
              My Bag ({cartItems.length} items)
            </h2>
            <button 
              onClick={onClose}
              className="p-2 -mr-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg p-3 shadow-sm flex gap-4 relative border border-gray-100">
                <div className="w-20 h-20 bg-gray-50 rounded-md overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                </div>
                
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-sm text-gray-800 font-medium line-clamp-2 pr-6">
                      {item.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-end justify-between mt-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold text-gray-900">₹{item.price}</span>
                      {item.mrp > item.price && (
                        <span className="text-xs text-gray-500 line-through">₹{item.mrp}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-3 border border-gray-200 rounded-md px-2 py-1">
                      <button className="text-gray-500 hover:text-purplle font-medium px-1">-</button>
                      <span className="text-sm font-medium text-gray-800">{item.qty}</span>
                      <button className="text-gray-500 hover:text-purplle font-medium px-1">+</button>
                    </div>
                  </div>
                </div>

                <button className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            {/* Savings Banner */}
            {totalDiscount > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-center text-sm text-green-700 font-medium">
                Yay! You are saving ₹{totalDiscount} on this order.
              </div>
            )}

            {/* Price Details */}
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">Price Details</h3>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex justify-between">
                  <span>Total MRP</span>
                  <span>₹{totalMRP}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount on MRP</span>
                  <span>-₹{totalDiscount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Charges</span>
                  <span className="text-green-600 font-medium">FREE</span>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-base font-bold text-gray-900">
                <span>Total Amount</span>
                <span>₹{totalAmount}</span>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-gray-500">Total Amount</p>
                <p className="text-xl font-bold text-gray-900">₹{totalAmount}</p>
              </div>
              <button className="bg-purplle hover:bg-purplle-dark text-white px-8 py-3 rounded-md font-bold text-sm shadow-md shadow-purplle/30 transition-all">
                Proceed to Pay
              </button>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
               <ShieldCheck size={16} className="text-green-600" />
               100% Safe and Secure Payments
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
