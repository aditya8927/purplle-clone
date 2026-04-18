import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import ProductCard from './ProductCard';

import 'swiper/css';
import 'swiper/css/navigation';

const ProductSection = ({ title, products, viewAllLink }) => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">{title}</h2>
        {viewAllLink && (
          <a href={viewAllLink} className="text-sm font-semibold text-purplle hover:underline">
            View All
          </a>
        )}
      </div>

      <div className="relative group/section">
        <Swiper
          modules={[Navigation]}
          spaceBetween={16}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          navigation={{
            nextEl: `.swiper-button-next-${title.replace(/\s+/g, '-')}`,
            prevEl: `.swiper-button-prev-${title.replace(/\s+/g, '-')}`,
          }}
          className="w-full pb-4 px-1"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className="h-auto">
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation */}
        <div className={`swiper-button-prev-${title.replace(/\s+/g, '-')} absolute top-1/2 -left-4 z-10 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-lg cursor-pointer opacity-0 group-hover/section:opacity-100 transition-opacity duration-300 disabled:opacity-0 disabled:cursor-not-allowed`}>
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600"><path d="m15 18-6-6 6-6"/></svg>
        </div>
        <div className={`swiper-button-next-${title.replace(/\s+/g, '-')} absolute top-1/2 -right-4 z-10 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-lg cursor-pointer opacity-0 group-hover/section:opacity-100 transition-opacity duration-300 disabled:opacity-0 disabled:cursor-not-allowed`}>
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600"><path d="m9 18 6-6-6-6"/></svg>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
