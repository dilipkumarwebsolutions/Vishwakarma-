import React from 'react';
import { motion } from 'motion/react';

export const Footer = () => {
  return (
    <footer className="bg-charcoal border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a href="#" className="flex items-center gap-3 mb-6 py-2">
              <img src="/assets/Logo.png" alt="Vishwakarma Hardware Logo" className="h-[65px] md:h-[80px] lg:h-[100px] w-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500" referrerPolicy="no-referrer" />
              <div className="flex flex-col justify-center">
                <span className="font-display font-bold text-xl md:text-2xl tracking-wider text-white leading-none mb-1">
                  VISHWAKARMA
                </span>
                <span className="text-gold text-[10px] md:text-xs tracking-[0.25em] font-medium uppercase leading-none">
                  Hardware
                </span>
              </div>
            </a>
            <p className="text-gray-400 font-light text-sm leading-relaxed max-w-sm">
              Elevating interiors with premium hardware, luxury curtain accessories, and superior electrical solutions in Pune.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Products', 'Why Us', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-gold transition-colors text-sm font-light">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-sm">Categories</h4>
            <ul className="space-y-3">
              {['Curtain Finials', 'Crystal Finials', 'Hardware Handles', 'Brackets & Accessories'].map((category) => (
                <li key={category}>
                  <a href="#products" className="text-gray-400 hover:text-gold transition-colors text-sm font-light">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs font-light mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Shri Vishwakarma Hardware & Electrical. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-gold transition-colors text-xs font-light">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-gold transition-colors text-xs font-light">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
