import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const SectionTitle = ({ title, subtitle, centered = true, light = false }) => {
  return (
    <motion.div 
      className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {subtitle && (
        <p className={`font-mono text-sm uppercase tracking-widest mb-3 ${light ? 'text-accent' : 'text-primaryBrand'}`}>
          {subtitle}
        </p>
      )}
      <h2 className={`font-fraunces text-4xl md:text-5xl font-semibold ${light ? 'text-white' : 'text-primaryText'}`}>
        {title}
      </h2>
      <div className={`mt-4 h-1 w-20 ${centered ? 'mx-auto' : ''} ${light ? 'bg-accent' : 'bg-primaryBrand'}`} />
    </motion.div>
  );
};

export default SectionTitle;
