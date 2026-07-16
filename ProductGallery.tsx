import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { categories, products, Product } from '../data';
import { X, ZoomIn } from 'lucide-react';

export const ProductGallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.categoryId === activeCategory);

  return (
    <section id="products" className="py-24 bg-charcoal-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold tracking-widest text-xs font-semibold uppercase">Exclusive Catalog</span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Signature <span className="text-gradient">Collection</span>
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 text-sm font-medium uppercase tracking-wider transition-all duration-300 border ${
                activeCategory === category.id
                  ? 'border-gold bg-gold text-charcoal'
                  : 'border-white/20 text-gray-400 hover:border-gold hover:text-gold'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Masonry/Grid Layout */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={product.id}
                className="group relative overflow-hidden bg-charcoal cursor-pointer border border-white/5"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <ZoomIn className="text-gold mb-2 h-6 w-6" />
                  <h3 className="text-white font-medium text-lg font-display">{product.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-charcoal/95 backdrop-blur-xl"
            onClick={() => setSelectedProduct(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-gold transition-colors"
              onClick={() => setSelectedProduct(null)}
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={selectedProduct.imageUrl}
                alt={selectedProduct.title}
                className="max-w-full max-h-[75vh] object-contain shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-display text-white mb-2">{selectedProduct.title}</h3>
                <p className="text-gold font-medium uppercase tracking-widest text-sm">
                  {categories.find(c => c.id === selectedProduct.categoryId)?.name}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
