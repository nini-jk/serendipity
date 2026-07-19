import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';
import Button from '../components/ui/Button';
import { businessInfo } from '../data/mockData';
import { FaWhatsapp, FaFacebook, FaInstagram, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send to the backend API
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="bg-cards py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle 
              title="Get in Touch" 
              subtitle="Contact Us"
            />
            <p className="font-inter text-primaryText/80 max-w-2xl mx-auto mt-6 text-lg">
              Have questions about our products or want to place an order? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-fraunces text-2xl font-bold text-primaryText mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <FaMapMarkerAlt className="w-6 h-6 text-primaryBrand mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-inter font-semibold text-primaryText">Address</p>
                    <p className="font-inter text-primaryText/70">{businessInfo.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <FaEnvelope className="w-6 h-6 text-primaryBrand mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-inter font-semibold text-primaryText">Email</p>
                    <a href={`mailto:${businessInfo.email}`} className="font-inter text-primaryText/70 hover:text-primaryBrand">
                      {businessInfo.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <FaPhone className="w-6 h-6 text-primaryBrand mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-inter font-semibold text-primaryText">Phone</p>
                    <a href={`tel:${businessInfo.phone}`} className="font-inter text-primaryText/70 hover:text-primaryBrand">
                      {businessInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mb-8">
                <h4 className="font-fraunces text-lg font-semibold text-primaryText mb-4">
                  Connect With Us
                </h4>
                <div className="flex space-x-4">
                  <a
                    href={businessInfo.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                  >
                    <FaWhatsapp size={20} />
                  </a>
                  <a
                    href={businessInfo.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                  >
                    <FaFacebook size={20} />
                  </a>
                  <a
                    href={businessInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                  >
                    <FaInstagram size={20} />
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-cards p-6 rounded-lg shadow-md">
                <h4 className="font-fraunces text-lg font-semibold text-primaryText mb-4">
                  Business Hours
                </h4>
                <div className="space-y-2 font-inter text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weekdays</span>
                    <span className="text-primaryText font-medium">{businessInfo.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weekend</span>
                    <span className="text-primaryText font-medium">{businessInfo.hours.weekend}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-cards p-8 rounded-xl shadow-lg">
                <h3 className="font-fraunces text-2xl font-bold text-primaryText mb-6">
                  Send us a Message
                </h3>
                
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h4 className="font-fraunces text-xl font-semibold text-primaryText mb-2">
                      Message Sent!
                    </h4>
                    <p className="font-inter text-gray-600">
                      We'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block font-inter text-sm font-medium text-primaryText mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryBrand font-inter"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block font-inter text-sm font-medium text-primaryText mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryBrand font-inter"
                        placeholder="john@example.com"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block font-inter text-sm font-medium text-primaryText mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryBrand font-inter"
                        placeholder="How can we help?"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block font-inter text-sm font-medium text-primaryText mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryBrand font-inter resize-none"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>
                    
                    <Button type="submit" variant="primary" size="lg" className="w-full">
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16 bg-cards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="aspect-video bg-gray-200 rounded-xl overflow-hidden relative"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <FaMapMarkerAlt className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="font-inter text-gray-500">Google Maps Integration</p>
                <p className="font-mono text-xs text-gray-400 mt-2">{businessInfo.address}</p>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80"
              alt="Map location"
              className="w-full h-full object-cover opacity-50"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
