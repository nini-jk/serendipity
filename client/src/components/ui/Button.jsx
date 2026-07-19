import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  href,
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-inter font-medium transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-primaryBrand text-white hover:bg-primaryText focus:ring-primaryBrand',
    accent: 'bg-accent text-white hover:bg-opacity-90 focus:ring-accent',
    outline: 'border-2 border-primaryBrand text-primaryBrand hover:bg-primaryBrand hover:text-white focus:ring-primaryBrand',
    white: 'bg-white text-primaryBrand hover:bg-gray-100 focus:ring-white',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const MotionLink = motion(Link);
  const MotionButton = motion.button;

  const commonProps = {
    whileHover: { scale: disabled ? 1 : 1.02 },
    whileTap: { scale: disabled ? 1 : 0.98 },
    className: `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`,
    disabled,
  };

  if (href) {
    return (
      <MotionLink to={href} {...commonProps}>
        {children}
      </MotionLink>
    );
  }

  return (
    <MotionButton type={type} onClick={onClick} {...commonProps}>
      {children}
    </MotionButton>
  );
};

export default Button;
