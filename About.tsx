import React from 'react';
import { motion } from 'motion/react';
import { shopImages } from '../data';
import { CheckCircle } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm group">
              <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img
                src={shopImages.interior}
                alt="Shop Interior"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -inset-4 border border-gold/30 -z-10 translate-x-4 translate-y-4" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-px w-8 bg-copper" />
              <span className="text-copper tracking-widest text-xs font-semibold uppercase">The Legacy</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white leading-tight">
              A Legacy of <span className="text-gradient">Excellence</span> & Quality.
            </h2>
            
            <p className="text-gray-400 mb-8 font-light leading-relaxed text-lg">
              Located in the heart of Pune at Durga Complex, Shri Vishwakarma Hardware & Electrical is your trusted destination for premium hardware and electrical solutions. We specialize in offering an exquisite collection of curtain accessories, designer finials, and luxury hardware handles that transform ordinary spaces into extraordinary masterpieces.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                'Premium Curtain Accessories & Finials',
                'High-grade Electrical Solutions',
                'Luxury Hardware Handles',
                'Uncompromised Customer Satisfaction'
              ].map((item, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <CheckCircle className="text-gold mr-3 h-5 w-5 shrink-0" />
                  <span className="font-light">{item}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="inline-block px-8 py-3 border border-gold text-gold font-medium uppercase tracking-wider text-sm hover:bg-gold hover:text-charcoal transition-all duration-300">
              Visit Our Store
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
