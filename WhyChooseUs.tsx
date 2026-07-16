import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Gem, HeadphonesIcon, Truck } from 'lucide-react';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: <Gem size={32} />,
      title: "Premium Quality",
      description: "We source only the finest materials, ensuring durability and timeless elegance in every product."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Trusted Reliability",
      description: "Years of experience serving the Pune community with honesty, transparency, and trust."
    },
    {
      icon: <HeadphonesIcon size={32} />,
      title: "Expert Guidance",
      description: "Our knowledgeable staff provides personalized recommendations tailored to your specific needs."
    },
    {
      icon: <Truck size={32} />,
      title: "Timely Fulfillment",
      description: "We respect your timelines, ensuring prompt readiness and delivery of your orders."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-charcoal relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute -top-64 -right-64 w-96 h-96 bg-gold/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px w-8 bg-copper" />
            <span className="text-copper tracking-widest text-xs font-semibold uppercase">The Advantage</span>
            <div className="h-px w-8 bg-copper" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Why Choose <span className="text-gradient">Us</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-8 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-charcoal flex items-center justify-center rounded-full mb-6 text-gold border border-gold/20 group-hover:border-gold group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-gold transition-colors">{feature.title}</h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
