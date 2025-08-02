import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import fgImage from '../assets/bg2.jpg'; // Your actual image path

const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' }); // trigger once when visible

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0e1235] px-4 py-10" ref={ref}>
      <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-br from-[#151c46] to-[#0e1235] text-white rounded-3xl shadow-lg w-full max-w-6xl p-6 md:p-10 relative overflow-hidden space-y-10 md:space-y-0">

        {/* Image Side (Animated on Scroll) */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 relative"
        >
          <img
            src={fgImage}
            alt="Doctors"
            className="relative z-10 rounded-2xl w-full h-auto object-cover shadow-lg"
          />
        </motion.div>

        {/* Text Side (Animated on Scroll) */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full md:w-1/2 md:pl-10 space-y-6"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-snug text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-300">
            "Beyond Boundaries, Ahead in Healthcare."
          </h2>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
            Pharmaceuticals isn't just evolving—it's revolutionizing how healthcare operates.
            At <span className="font-semibold text-white">Fourmax Pharmaceuticals</span>,
            we develop <span className="text-purple-300">innovative, reliable, and future-ready solutions</span> 
            that help improve patient outcomes through <span className="text-purple-300">research, quality manufacturing, and global distribution</span> 
            in a rapidly changing world.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 bg-blue-600 hover:bg-blue-700 transition px-6 py-2 rounded-full text-white font-semibold shadow-md w-fit"
          >
            LEARN MORE
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
