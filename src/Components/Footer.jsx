import React from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-black text-zinc-400 py-16 border-t border-zinc-900 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Column 1: Logo + Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              
              {/* Logo */}
              <img
                src={logo}
                alt="Company Logo"
                className="h-12 w-auto object-contain"
              />

              {/* Company Name */}
              <div className="flex flex-col leading-tight">
                <span className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
                  TAAJ SINGH OPC
                </span>
                <span className="text-sm text-zinc-500 font-medium">
                  Private Limited
                </span>
              </div>
            </Link>

            <p className="leading-relaxed text-sm md:text-base">
              339, Nitesh Vihar, Dhandra Road,<br />
              Basant Avenue, Ludhiana,<br />
              Punjab - 141013, India
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">
              Quick Links
            </h4>

            <ul className="space-y-4 text-sm md:text-base font-medium">
              {['Home', 'About', 'Service', 'Portfolio', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                    className="hover:text-white transition-colors duration-300 inline-block"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">
              Connect
            </h4>

            <ul className="space-y-4 text-sm md:text-base font-medium">
              <li>
                <a
                  href="mailto:hello@taajsinghopc.in"
                  className="hover:text-white transition-colors duration-300"
                >
                  hello@taajsinghopc.in
                </a>
              </li>

              <li>
                <a
                  href="https://www.taajsinghopc.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors duration-300"
                >
                  www.taajsinghopc.in
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm">
          <p>© 2026 Taaj Singh OPC Private Limited. All rights reserved.</p>

          <div className="flex gap-6">
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors duration-300"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-conditions"
              className="hover:text-white transition-colors duration-300"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
