import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiX } from 'react-icons/fi';
import SectionTitle from '../components/ui/SectionTitle';
import Button from '../components/ui/Button';
import { businessInfo } from '../data/mockData';
import { FaWhatsapp } from 'react-icons/fa';

const CustomPoster = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [selectedSize, setSelectedSize] = useState('18x24"');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const sizes = [
    { size: '12x18"', price: 59 },
    { size: '18x24"', price: 79 },
    { size: '24x36"', price: 99 },
    { size: '30x40"', price: 129 },
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreview(null);
  };

  const currentPrice = sizes.find(s => s.size === selectedSize)?.price || 0;

  const contactMessage = encodeURIComponent(
    `Hi! I'm interested in a custom poster.\nSize: ${selectedSize}\nI have my own design ready to share.`
  );

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="bg-cards py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle 
            title="Custom Poster" 
            subtitle="Your Design, Our Craft"
          />
          <p className="font-inter text-primaryText/80 max-w-2xl mx-auto mt-4">
            Have a special photo, artwork, or design? We'll mount it on our premium 
            wooden backing to create a unique piece of wall art just for you.
          </p>
        </div>
      </section>

      {/* Upload Section */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-cards rounded-xl p-8 shadow-lg"
          >
            <h3 className="font-fraunces text-2xl font-semibold text-primaryText mb-6">
              Upload Your Design
            </h3>

            {!preview ? (
              <div
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                  dragActive ? 'border-primaryBrand bg-primaryBrand/5' : 'border-gray-300'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <FiUpload className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <p className="font-inter text-primaryText mb-2">
                  Drag and drop your file here, or{' '}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-primaryBrand hover:underline font-medium"
                  >
                    browse
                  </button>
                </p>
                <p className="font-mono text-xs text-gray-500">
                  Supports: JPG, PNG, PDF (Max 50MB)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleChange}
                  accept="image/*,.pdf"
                  className="hidden"
                />
              </div>
            ) : (
              <div className="relative">
                <div className="aspect-video rounded-lg overflow-hidden bg-white mb-4">
                  <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                </div>
                <button
                  onClick={removeFile}
                  className="absolute top-2 right-2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                >
                  <FiX size={20} className="text-primaryText" />
                </button>
                <p className="font-mono text-sm text-gray-600">
                  Selected: {selectedFile?.name}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Size Selection */}
      <section className="py-16 bg-cards">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-fraunces text-2xl font-semibold text-primaryText mb-6">
              Choose Your Size
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sizes.map((option) => (
                <button
                  key={option.size}
                  onClick={() => setSelectedSize(option.size)}
                  className={`p-6 rounded-lg border-2 transition-all text-center ${
                    selectedSize === option.size
                      ? 'border-primaryBrand bg-primaryBrand/5'
                      : 'border-gray-200 hover:border-primaryBrand/50'
                  }`}
                >
                  <p className="font-mono text-lg font-semibold text-primaryText mb-2">
                    {option.size}
                  </p>
                  <p className="font-inter text-primaryBrand font-medium">
                    ${option.price}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Guidelines */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-cards rounded-xl p-8 shadow-lg"
          >
            <h3 className="font-fraunces text-2xl font-semibold text-primaryText mb-6">
              Upload Guidelines
            </h3>
            <ul className="space-y-4 font-inter text-primaryText/80">
              <li className="flex items-start">
                <span className="w-6 h-6 rounded-full bg-primaryBrand/10 text-primaryBrand flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                  1
                </span>
                <span>For best results, use high-resolution images (at least 300 DPI at your chosen size)</span>
              </li>
              <li className="flex items-start">
                <span className="w-6 h-6 rounded-full bg-primaryBrand/10 text-primaryBrand flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                  2
                </span>
                <span>We accept JPG, PNG, and PDF formats. Maximum file size is 50MB.</span>
              </li>
              <li className="flex items-start">
                <span className="w-6 h-6 rounded-full bg-primaryBrand/10 text-primaryBrand flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                  3
                </span>
                <span>Make sure your design has proper margins for the wooden mounting.</span>
              </li>
              <li className="flex items-start">
                <span className="w-6 h-6 rounded-full bg-primaryBrand/10 text-primaryBrand flex items-center justify-center mr-3 flex-shrink-0 text-sm font-bold">
                  4
                </span>
                <span>After submitting, we'll review your file and contact you within 24 hours.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primaryBrand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="font-fraunces text-3xl font-bold text-white mb-4">
              Ready to Create Your Custom Poster?
            </h3>
            <p className="font-inter text-white/80 mb-8 max-w-xl mx-auto">
              Contact us with your design and preferred size. We'll guide you through 
              the process and provide a quote.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`${businessInfo.social.whatsapp}?text=${contactMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-green-500 text-white rounded-lg font-inter font-medium hover:bg-green-600 transition-colors shadow-lg"
              >
                <FaWhatsapp className="mr-2" size={20} />
                Contact on WhatsApp
              </a>
              <Button href="/contact" variant="white" size="lg">
                Use Contact Form
              </Button>
            </div>
            <p className="font-mono text-xs text-white/60 mt-6">
              Estimated production time: 3-5 business days
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CustomPoster;
