import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Heart } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="glass-header sticky top-0 z-50 border-b border-fyne-border/50">
      <div className="container-padding">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 group"
            data-testid="logo-link"
          >
            <div className="w-10 h-10 bg-fyne-primary rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-fyne-text" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-fyne-text text-lg leading-tight">
                Fyne Grace
              </span>
              <span className="text-xs text-fyne-text-secondary leading-tight">
                Health Services
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" data-testid="desktop-nav">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-${link.name.toLowerCase()}`}
                className={`font-body font-medium transition-colors duration-200 relative ${
                  isActive(link.path)
                    ? 'text-fyne-primary'
                    : 'text-fyne-text-secondary hover:text-fyne-primary'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-fyne-primary rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+1234567890" 
              className="flex items-center gap-2 text-fyne-text-secondary hover:text-fyne-primary transition-colors"
              data-testid="phone-link"
            >
              <Phone className="w-4 h-4" />
              <span className="font-body text-sm">(123) 456-7890</span>
            </a>
            <Link
              to="/contact"
              data-testid="header-contact-btn"
              className="bg-fyne-primary text-fyne-text hover:bg-fyne-primary-hover rounded-full px-6 py-2.5 font-body font-semibold text-sm transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-fyne-text"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-fyne-border"
            data-testid="mobile-menu"
          >
            <nav className="container-padding py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  data-testid={`mobile-nav-${link.name.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-body font-medium py-2 transition-colors duration-200 ${
                    isActive(link.path)
                      ? 'text-fyne-primary'
                      : 'text-fyne-text-secondary hover:text-fyne-primary'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-fyne-border mt-2">
                <a 
                  href="tel:+1234567890" 
                  className="flex items-center gap-2 text-fyne-text-secondary mb-4"
                >
                  <Phone className="w-4 h-4" />
                  <span className="font-body">(123) 456-7890</span>
                </a>
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-center bg-fyne-primary text-fyne-text hover:bg-fyne-primary-hover rounded-full px-6 py-3 font-body font-semibold transition-all duration-300"
                >
                  Get in Touch
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
