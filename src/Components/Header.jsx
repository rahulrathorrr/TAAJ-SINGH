import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from "../assets/logo.png";

const Header = () => {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        
        {/* Logo + Company Name */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          {/* Logo */}
          <img
            src={logo}
            alt="Company Logo"
            className="h-12 md:h-14 w-auto object-contain"
          />

          {/* Company Name */}
          <div className="flex flex-col leading-tight">
            <span className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              TAAJ SINGH OPC
            </span>
            <span className="text-sm md:text-lg text-zinc-400 font-medium">
              Private Limited
            </span>
          </div>
        </Link>

        {/* Navigation Buttons */}
        <nav className="hidden md:flex gap-8">
          {['home', 'about', 'service', 'portfolio', 'contact'].map((item) => (
            <Link
              key={item}
              to={`/${item === 'home' ? '' : item}`}
              className="text-lg font-medium text-zinc-400 hover:text-white uppercase tracking-wider transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"></span>
            </Link>
          ))}
        </nav>

      </div>
    </motion.header>
  );
};

export default Header;
