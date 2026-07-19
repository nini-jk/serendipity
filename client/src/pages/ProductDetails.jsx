import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiShare2 } from 'react-icons/fi';
import { FaWhatsapp, FaFacebook, FaInstagram } from 'react-icons/fa';
import SectionTitle from '../components/ui/SectionTitle';
import PosterCard from '../components/ui/PosterCard';
import Button from '../components/ui/Button';
import { products, businessInfo } from '../data/mockData';

const ProductDetails = () => {
  const { slug } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);

  const product = products.find(p => p.slug === slug);
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  useEffect(() => {
    if (product?.dimensions?.length > 0) {
      setSelectedSize(product.dimensions[0]);
    }
    window.scrollTo(0, 0);
  }, [product]);

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-fraunces text-3xl text-primaryText mb-4">Product Not Found</h1>
          <Link to="/products" className="text-primaryBrand hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const shareUrl = encodeURIComponent(window.location.href);
  const shareText = encodeURIComponent(`Check out ${product.name} from Serendipity!`);

  return (
    <div className="pt-20 min-h-screen">
      {/* Product Details */}
      <section className="py-12 bg-cards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-xl bg-white">
                {/* Wooden edge effect */}
                <div className="absolute inset-0 pointer-events-none z-10">
                  <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-[#8B6F47] to-[#6B533A]" />
                  <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-[#8B6F47] to-[#6B533A]" />
                  <div className="absolute left-0 right-0 bottom-0 h-4 bg-gradient-to-t from-[#6B533A] to-[#8B6F47]" />
                  <div className="absolute left-0 right-0 top-0 h-3 bg-gradient-to-b from-[#8B6F47] to-[#6B533A]" />
                </div>
                
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage}
                    src={product.images[currentImage]}
                    alt={`${product.name} - View ${currentImage + 1}`}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors z-20"
                      aria-label="Previous image"
                    >
                      <FiChevronLeft size={20} className="text-primaryBrand" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors z-20"
                      aria-label="Next image"
                    >
                      <FiChevronRight size={20} className="text-primaryBrand" />
                    </button>
                  </>
                )}

                {/* Image indicators */}
                {product.images.length > 1 && (
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
                    {product.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImage(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImage ? 'bg-white w-6' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnail strip */}
              {product.images.length > 1 && (
                <div className="flex gap-2 mt-4 overflow-x-auto">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded overflow-hidden border-2 transition-colors ${
                        index === currentImage ? 'border-primaryBrand' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col"
            >
              <p className="font-mono text-sm uppercase tracking-wider text-secondaryAccent mb-2">
                {product.category}
              </p>
              <h1 className="font-fraunces text-4xl md:text-5xl font-bold text-primaryText mb-4">
                {product.name}
              </h1>
              <p className="font-inter text-3xl font-semibold text-primaryBrand mb-6">
                From ${product.price}
              </p>

              <div className="prose prose-lg mb-8">
                <p className="font-inter text-primaryText/80 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Materials */}
              <div className="bg-background p-6 rounded-lg mb-8">
                <h3 className="font-fraunces text-lg font-semibold text-primaryText mb-2">
                  Materials & Quality
                </h3>
                <p className="font-inter text-primaryText/70 text-sm">
                  {product.materials}
                </p>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <h3 className="font-fraunces text-lg font-semibold text-primaryText mb-4">
                  Available Sizes
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.dimensions.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-lg font-mono text-sm transition-all ${
                        selectedSize === size
                          ? 'bg-primaryBrand text-white'
                          : 'bg-cards text-primaryText hover:bg-primaryBrand/10'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Buttons */}
              <div className="space-y-4 mb-8">
                <p className="font-inter text-sm text-gray-600">
                  Interested? Contact us to order:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={`${businessInfo.social.whatsapp}?text=${shareText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-6 py-3 bg-green-500 text-white rounded-lg font-inter font-medium hover:bg-green-600 transition-colors"
                  >
                    <FaWhatsapp className="mr-2" size={18} />
                    WhatsApp
                  </a>
                  <a
                    href={businessInfo.social.messenger}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg font-inter font-medium hover:bg-blue-700 transition-colors"
                  >
                    <FaFacebook className="mr-2" size={18} />
                    Messenger
                  </a>
                  <a
                    href={businessInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-inter font-medium hover:opacity-90 transition-opacity"
                  >
                    <FaInstagram className="mr-2" size={18} />
                    Instagram
                  </a>
                </div>
              </div>

              {/* Share */}
              <div className="flex items-center gap-4 pt-6 border-t">
                <span className="font-inter text-sm text-gray-600">Share:</span>
                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-cards hover:bg-green-100 rounded-full transition-colors"
                  >
                    <FaWhatsapp size={18} className="text-green-600" />
                  </a>
                  <a
                    href={`https://facebook.com/sharer/sharer.php?u=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-cards hover:bg-blue-100 rounded-full transition-colors"
                  >
                    <FaFacebook size={18} className="text-blue-600" />
                  </a>
                  <a
                    href={`https://instagram.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-cards hover:bg-pink-100 rounded-full transition-colors"
                  >
                    <FaInstagram size={18} className="text-pink-600" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle 
              title="You May Also Like" 
              subtitle="Related Products"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {relatedProducts.map((product, index) => (
                <PosterCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
