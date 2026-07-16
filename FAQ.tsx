import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What types of hardware products do you offer?',
    answer: 'We offer a wide range of premium hardware products, including luxury curtain accessories, crystal finials, architectural hardware handles, and superior electrical solutions suitable for both residential and commercial projects.',
  },
  {
    question: 'Do you offer bulk pricing for interior designers and contractors?',
    answer: 'Yes, we have specialized pricing and dedicated support for B2B partners, interior designers, and contractors. Please contact our sales team with your project requirements for customized quotes.',
  },
  {
    question: 'What is your shipping and delivery policy?',
    answer: 'We provide prompt delivery services across Pune and surrounding regions. Standard delivery usually takes 2-4 business days. For urgent requirements or bulk orders, expedited shipping options are available.',
  },
  {
    question: 'Can I return or exchange products if they do not fit?',
    answer: 'We accept returns and exchanges within 7 days of purchase, provided the items are unused, in their original packaging, and accompanied by the original receipt. Custom-ordered items may not be eligible for returns.',
  },
  {
    question: 'Do you provide installation services?',
    answer: 'While we primarily focus on supplying premium hardware, we have a network of trusted and skilled professionals in Pune whom we can recommend for flawless installation of our products.',
  },
];

export const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-charcoal-light relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px w-8 bg-copper" />
            <span className="text-copper tracking-widest text-xs font-semibold uppercase">Got Questions?</span>
            <div className="h-px w-8 bg-copper" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-charcoal border border-white/5 rounded-sm overflow-hidden"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
              >
                <span className="text-lg font-medium text-white pr-8 group-hover:text-gold transition-colors">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-gold transition-transform duration-300 flex-shrink-0 ${activeIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-gray-400 font-light leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};
