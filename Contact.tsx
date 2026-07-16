import React, { useState } from 'react';
import { motion } from 'motion/react';
import { businessInfo } from '../data';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    product: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.message || !formData.product) {
      alert('Please fill all required fields');
      return;
    }
    
    setIsSubmitting(true);
    
    const text = `New Website Enquiry

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Company: ${formData.company}
Product / Service: ${formData.product}
Message: ${formData.message}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/919257883976?text=${encodedText}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSubmitting(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        company: '',
        product: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold tracking-widest text-xs font-semibold uppercase">Get in Touch</span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Contact & <span className="text-gradient">Location</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-8 md:p-10"
          >
            <h3 className="text-2xl font-display font-medium text-white mb-6">Send an Inquiry</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors font-light"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Phone Number *</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors font-light"
                    placeholder="Your Phone"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                  <input 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors font-light"
                    placeholder="Your Email"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Company</label>
                  <input 
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors font-light"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Product / Service *</label>
                <input 
                  type="text"
                  name="product"
                  required
                  value={formData.product}
                  onChange={handleChange}
                  className="w-full bg-charcoal border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors font-light"
                  placeholder="Product or Service needed"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Message or Requirements *</label>
                <textarea 
                  rows={4}
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-charcoal border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors font-light resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gold text-charcoal font-medium uppercase tracking-wider text-sm hover:bg-gold-light transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Redirecting to WhatsApp...' : 'Submit Inquiry'}
              </button>
            </form>
          </motion.div>

          {/* Contact Details & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-charcoal flex items-center justify-center rounded-full text-gold mr-4 shrink-0 border border-white/5">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Visit Store</h4>
                  <p className="text-gray-400 text-sm font-light leading-relaxed">{businessInfo.address}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 bg-charcoal flex items-center justify-center rounded-full text-gold mr-4 shrink-0 border border-white/5">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Call Us</h4>
                  <p className="text-gray-400 text-sm font-light"><a href={`tel:${businessInfo.phone}`} className="hover:text-gold transition-colors">{businessInfo.phoneDisplay}</a></p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 bg-charcoal flex items-center justify-center rounded-full text-gold mr-4 shrink-0 border border-white/5">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email Us</h4>
                  <p className="text-gray-400 text-sm font-light"><a href={`mailto:${businessInfo.email}`} className="hover:text-gold transition-colors">{businessInfo.email}</a></p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 bg-charcoal flex items-center justify-center rounded-full text-gold mr-4 shrink-0 border border-white/5">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Business Hours</h4>
                  <p className="text-gray-400 text-sm font-light">Mon - Sat: 9:00 AM - 8:30 PM<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="flex-grow w-full min-h-[250px] bg-charcoal border border-white/10 relative overflow-hidden group">
              {/* Optional overlay for styling before hover */}
              <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-colors duration-300 pointer-events-none z-10"></div>
              <iframe 
                src={businessInfo.mapUrl} 
                title="Store Location"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              ></iframe>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
