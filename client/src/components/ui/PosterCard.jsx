import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const PosterCard = ({ product, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      className="group perspective"
    >
      <Link to={`/products/${product.slug}`} className="block">
        <div className="relative bg-cards rounded-sm overflow-hidden shadow-lg transition-shadow duration-300 hover:shadow-xl">
          {/* Wooden Edge Effect - Visible on sides and bottom */}
          <div className="absolute inset-0 pointer-events-none z-20">
            {/* Left wooden edge */}
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-[#8B6F47] to-[#6B533A]" />
            {/* Right wooden edge */}
            <div className="absolute right-0 top-0 bottom-0 w-3 bg-gradient-to-l from-[#8B6F47] to-[#6B533A]" />
            {/* Bottom wooden edge */}
            <div className="absolute left-0 right-0 bottom-0 h-3 bg-gradient-to-t from-[#6B533A] to-[#8B6F47]" />
            {/* Top wooden edge (thinner) */}
            <div className="absolute left-0 right-0 top-0 h-2 bg-gradient-to-b from-[#8B6F47] to-[#6B533A]" />
          </div>

          {/* Product Image */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-primaryBrand/0 group-hover:bg-primaryBrand/20 transition-colors duration-300" />
            
            {/* Quick view badge */}
            <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded text-xs font-mono text-primaryBrand uppercase tracking-wider">
                View Details
              </div>
            </div>

            {/* Category badge */}
            {product.featured && (
              <div className="absolute top-4 left-4 z-10">
                <div className="bg-accent px-3 py-1.5 rounded text-xs font-medium text-white uppercase tracking-wider">
                  Featured
                </div>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="p-5 pt-4">
            <p className="font-mono text-xs uppercase tracking-wider text-secondaryAccent mb-2">
              {product.category}
            </p>
            <h3 className="font-fraunces text-xl font-semibold text-primaryText mb-2 group-hover:text-primaryBrand transition-colors">
              {product.name}
            </h3>
            <div className="flex items-center justify-between">
              <span className="font-inter text-lg font-medium text-primaryBrand">
                ${product.price}
              </span>
              <span className="font-mono text-xs text-gray-500">
                From {product.dimensions[0]}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PosterCard;
