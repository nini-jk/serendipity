import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { businessInfo } from '../../data/mockData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Custom Poster', path: '/custom' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-primaryBrand text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-fraunces text-2xl font-bold">Serendipity</h3>
            <p className="font-inter text-white/80 text-sm leading-relaxed">
              Premium wooden-mounted posters. Every artwork is printed on high-quality 
              certificate paper and hand-mounted onto plywood.
            </p>
            <div className="flex space-x-4">
              <a 
                href={businessInfo.social.whatsapp} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/80 hover:text-accent transition-colors"
              >
                <FaWhatsapp size={20} />
              </a>
              <a 
                href={businessInfo.social.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/80 hover:text-accent transition-colors"
              >
                <FaFacebook size={20} />
              </a>
              <a 
                href={businessInfo.social.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/80 hover:text-accent transition-colors"
              >
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-fraunces text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="font-inter text-white/80 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-fraunces text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/products?category=nature" className="font-inter text-white/80 hover:text-accent transition-colors text-sm">Nature</Link></li>
              <li><Link to="/products?category=abstract" className="font-inter text-white/80 hover:text-accent transition-colors text-sm">Abstract</Link></li>
              <li><Link to="/products?category=minimalist" className="font-inter text-white/80 hover:text-accent transition-colors text-sm">Minimalist</Link></li>
              <li><Link to="/products?category=vintage" className="font-inter text-white/80 hover:text-accent transition-colors text-sm">Vintage</Link></li>
              <li><Link to="/products?category=animals" className="font-inter text-white/80 hover:text-accent transition-colors text-sm">Animals</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-fraunces text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 font-inter text-white/80 text-sm">
              <li>{businessInfo.email}</li>
              <li>{businessInfo.phone}</li>
              <li className="pt-2">
                <p className="text-xs uppercase tracking-wider text-white/60 mb-1">Hours</p>
                <p>Weekdays: {businessInfo.hours.weekdays}</p>
                <p>Weekend: {businessInfo.hours.weekend}</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-inter text-white/60 text-sm">
              © {currentYear} Serendipity. All rights reserved.
            </p>
            <p className="font-mono text-white/40 text-xs">
              Handcrafted with love
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
