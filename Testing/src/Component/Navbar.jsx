import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AiOutlineHome,
  AiOutlineAppstore,
  AiOutlineInfoCircle,
  AiOutlineTeam,
} from 'react-icons/ai';
import { FiPhone } from 'react-icons/fi';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import logo from '../assets/logoo.png';
import name from '../assets/name.png';

// Navigation links with paths
const links = [
  { name: 'HOME', icon: <AiOutlineHome />, path: '/' },
  { name: 'PRODUCTS', icon: <AiOutlineAppstore />, path: '/products' },
  { name: 'ABOUT US', icon: <AiOutlineInfoCircle />, path: '/about' },
  { name: 'CAREERS', icon: <AiOutlineTeam />, path: '/careers' },
  { name: 'CONTACT', icon: <FiPhone />, path: '/contact' },
];

const Navbar = () => {
  const [active, setActive] = useState('HOME');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Update active link on route change
  useEffect(() => {
    const current = links.find(link => link.path === location.pathname);
    if (current) setActive(current.name);
  }, [location]);

  // Scroll effect for progress bar and background blur
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / scrollHeight) * 100;
      setScrollProgress(progress);
      setScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
        ? 'backdrop-blur-md bg-white/10 shadow-lg py-2'
        : 'bg-gradient-to-r from-[#5a7291] to-[#a01258] py-4'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4">
          {/* Logo + Name */}
          <div className="flex items-center space-x-4">
            <img src={logo} alt="Logo" className="h-20 w-20 object-contain" />
            <img src={name} alt="FourmaX Pharma" className="h-10 md:h-14 object-contain" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {links.map(link => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setActive(link.name)}
                className={({ isActive }) =>
                  `group relative flex items-center space-x-2 cursor-pointer transition-all duration-300 ${isActive
                    ? 'text-white text-base font-bold'
                    : 'text-white/80 text-sm font-medium'}`
                }
              >
                <span className="text-lg">{link.icon}</span>
                <span>{link.name}</span>
              </NavLink>
            ))}
          </div>

          {/* Hamburger Menu Icon */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-white text-2xl">
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.4 }}
              className="md:hidden overflow-hidden mt-2"
            >
              <div className="flex flex-col space-y-3 bg-white/10 p-4 rounded-xl backdrop-blur-sm shadow-lg">
                {links.map(link => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => {
                      setActive(link.name);
                      setMenuOpen(false);
                    }}
                    className={({ isActive }) =>
                      `flex items-center space-x-3 text-base cursor-pointer ${isActive
                        ? 'text-white font-bold'
                        : 'text-white/80'}`
                    }
                  >
                    <span className="text-lg">{link.icon}</span>
                    <span>{link.name}</span>
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Scroll Progress Bar */}
      <div className="h-1 bg-blue-400 w-full sticky top-0 z-40">
        <div
          className="h-full bg-white transition-all duration-300 ease-linear"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </>
  );
};

export default Navbar;
