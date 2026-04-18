import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { ShieldCheck, RefreshCw, Truck, CreditCard } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const HeroCarousel = () => {
  const banners = [
    {
      id: 1,
      image: '/assets/hero_banner.png',
      alt: 'Purplle Sale Banner 1',
    },
    {
      id: 2,
      image: '/assets/hero_banner_2.png',
      alt: 'Purplle Sale Banner 2',
    },
    {
      id: 3,
      image: '/assets/hero_banner.png',
      alt: 'Purplle Sale Banner 3',
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-2 md:px-4 py-4 md:py-6">
      <div className="rounded-xl overflow-hidden shadow-sm group">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          loop={true}
          className="w-full h-[200px] sm:h-[300px] md:h-[400px] relative"
        >
          {banners.map((banner) => (
            <SwiperSlide key={banner.id}>
              <div className="w-full h-full relative cursor-pointer">
                <img
                  src={banner.image}
                  alt={banner.alt}
                  className="w-full h-full object-cover sm:object-fill"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent flex flex-col justify-center px-8 sm:px-16">
                   <div className="bg-purplle text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full w-fit mb-2 shadow-sm animate-bounce">
                     MEGA SALE IS LIVE
                   </div>
                   <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-2">
                     UP TO 50% OFF
                   </h2>
                   <p className="text-white text-sm sm:text-lg font-medium drop-shadow-md mb-6 max-w-md hidden sm:block">
                     Explore our premium collection of authentic beauty products at unbeatable prices.
                   </p>
                   <button className="bg-white text-purplle px-6 py-2.5 rounded-full text-sm sm:text-base font-bold w-fit hover:bg-purplle hover:text-white transition-all shadow-lg active:scale-95">
                     Shop Now
                   </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
          
          {/* Custom Navigation Buttons (Visible on Hover) */}
          <div className="swiper-button-prev-custom absolute top-1/2 left-4 z-10 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-800"><path d="m15 18-6-6 6-6"/></svg>
          </div>
          <div className="swiper-button-next-custom absolute top-1/2 right-4 z-10 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-800"><path d="m9 18 6-6-6-6"/></svg>
          </div>
        </Swiper>
      </div>
      
      {/* Trust Badges / Quick Links row below banner */}
      <div className="grid grid-cols-4 md:flex md:justify-center gap-2 md:gap-8 mt-6 pb-2 border-b border-gray-100">
        {[
          { icon: <ShieldCheck size={32} className="text-purplle" />, text: '100% Authentic' },
          { icon: <RefreshCw size={32} className="text-purplle" />, text: 'Easy Return Policy' },
          { icon: <Truck size={32} className="text-purplle" />, text: 'Free Shipping*' },
          { icon: <CreditCard size={32} className="text-purplle" />, text: 'Secure Payments' }
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col md:flex-row items-center gap-2 text-center md:text-left">
            {item.icon}
            <span className="text-[10px] md:text-xs font-medium text-gray-700 leading-tight">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
