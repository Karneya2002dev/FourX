import React from 'react';
import banner1 from '../assets/banner1.png';
import banner2 from '../assets/banner2.png';
import banner3 from '../assets/banner3.png';

const images = [banner1, banner2, banner3];

const ImageCarousel = () => {
  return (
    <div className="relative overflow-hidden w-full py-6 bg-gradient-to-r from-[#fbc2eb] via-[#a6c1ee] to-[#fbc2eb]">
      {/* Gradient Masks */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-12 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-12 sm:w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

      {/* Scrolling Track */}
      <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
        {[...images, ...images].map((img, index) => (
          <div
            key={index}
            className="mx-3 bg-[#001f3f] rounded-2xl p-2 sm:p-3 transition-transform duration-500 ease-in-out hover:scale-105 hover:shadow-xl border border-gray-200"
          >
            <img
              src={img}
              alt={`carousel-img-${index}`}
              className="w-48 sm:w-64 h-28 sm:h-40 object-contain rounded-xl"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
