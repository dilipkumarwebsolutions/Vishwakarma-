import React from 'react';
import { motion } from 'motion/react';
import { shopImages } from '../data';

export const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-charcoal/80 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 to-transparent z-10" />
        <img
          src={shopImages.exterior}
          alt="Shri Vishwakarma Hardware & Electrical Shop"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold tracking-[0.3em] text-xs font-semibold uppercase">Premium Quality</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
            Shri Vishwakarma <br />
            <span className="text-gradient">Hardware & Electrical</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 font-light mb-10 max-w-2xl leading-relaxed">
            Premium Hardware | Electrical | Curtain Accessories | Home Improvement Solutions.
            Elevating spaces with uncompromised quality and elegant designs since inception.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#products" className="px-8 py-4 bg-gold text-charcoal font-medium uppercase tracking-wider text-sm hover:bg-gold-light transition-all duration-300 flex items-center justify-center text-center shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]">
              Explore Collection
            </a>
            <a href="#contact" className="px-8 py-4 bg-transparent border border-white/30 text-white font-medium uppercase tracking-wider text-sm hover:bg-white/10 hover:border-white transition-all duration-300 flex items-center justify-center text-center">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <a href="#about" className="flex flex-col items-center text-gray-400 hover:text-gold transition-colors">
          <span className="text-xs uppercase tracking-widest mb-2 font-light">Scroll Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
        </a>
      </motion.div>
    </section>
  );
};
