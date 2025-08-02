import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import banner1 from '../assets/banner1.png';
import banner2 from '../assets/banner2.png';
import banner3 from '../assets/banner3.png';
import ImageCarousel from './ImageCarousel';


const banners = [
  {
    image: banner3,
    title: 'Safe Hands for Your Health',
    // description: 'We care like family. Quality you can trust.',
    buttonLabel: 'Discover More',
  },
  {
    image: banner2,
    title: 'Pharmaceutical Excellence',
    // description: 'Empowering healthcare with technology.',
    buttonLabel: 'Learn More',
  },
  {
    image: banner1,
    title: 'Innovate for Wellness',
    // description: 'Leading the future of medical science.',
    buttonLabel: 'Our Products',
  },
];

const Carousel = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setIndex((index + 1) % banners.length);
  const prevSlide = () => setIndex((index - 1 + banners.length) % banners.length);

  return (
    <>
    <div className="relative w-full h-[380px] sm:h-[420px] md:h-[500px] lg:h-[600px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={banners[index].image}
          initial={{ opacity: 0, scale: 1.05, borderRadius: '2rem' }}
          animate={{ opacity: 1, scale: 1, borderRadius: '0.75rem' }}
          exit={{ opacity: 0, scale: 1.05, borderRadius: '2rem' }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Image */}
          <img
            src={banners[index].image}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-contain"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

          {/* Caption */}
          <div className="absolute top-1/2 right-1/2 transform translate-x-1/2 -translate-y-1/2 text-center w-full px-4 sm:px-10">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl sm:text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-[#00c6ff] via-[#ff61d2] to-[#845ec2] bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] tracking-wide"
            >
              {banners[index].title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-2 text-sm sm:text-base md:text-lg text-purple-200"
            >
              {banners[index].description}
            </motion.p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="mt-4 px-5 py-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-[#00c6ff] hover:to-[#845ec2] text-white font-medium text-sm md:text-base rounded-full shadow-md transition-all duration-500 ease-in-out"
            >
              {banners[index].buttonLabel}
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 text-white text-3xl sm:text-4xl bg-black/40 p-1 sm:p-2 rounded-full hover:bg-black/70 transition z-20"
      >
        <HiChevronLeft />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 text-white text-3xl sm:text-4xl bg-black/40 p-1 sm:p-2 rounded-full hover:bg-black/70 transition z-20"
      >
        <HiChevronRight />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition ${
              i === index ? 'bg-gradient-to-r from-pink-500 to-purple-500' : 'bg-white/30'
            }`}
          ></button>
        ))}
      </div>

    </div>
 
    </>
  );
};

export default Carousel;
