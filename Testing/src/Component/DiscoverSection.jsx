import React from 'react';
import { motion } from 'framer-motion';

const DiscoverSection = () => {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-blue-950 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-950 bg-cover bg-center px-4"
      style={{
        backgroundImage: `linear-gradient(to bottom right, rgba(15,23,42,0.9), rgba(30,41,59,0.9)), url('/your-background.jpg')`,
        backgroundBlendMode: 'overlay',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="max-w-4xl bg-blue-900/90 bg-[url('/stripes.svg')] bg-[length:20px_20px] bg-blend-overlay text-white p-10 md:p-14 rounded-3xl shadow-2xl backdrop-blur-sm"
      >
        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold mb-4 text-white border-l-4 border-pink-500 pl-4"
        >
          Discover Our Innovative Products
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-lg md:text-xl italic leading-relaxed text-white"
        >
          <span className="text-white font-semibold">"Beyond Boundaries, Ahead in Healthcare."</span><br />
          Pharmaceuticals isn't just evolving—{' '}
          <span className="font-semibold text-white">it's revolutionizing how healthcare operates.</span> At
          Fourmax Pharmaceuticals, we develop{' '}
          <span className="text-purple-300 italic">innovative, reliable, and future-ready solutions</span> that help improve patient outcomes{' '}
          <span className="text-gradient bg-gradient-to-r from-purple-400 to-blue-300 bg-clip-text text-transparent italic">
            through research, quality manufacturing, and global distribution
          </span>{' '}
          <span className="font-semibold italic text-white">in a rapidly changing world.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-8"
        >
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg">
            LEARN MORE
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default DiscoverSection;
