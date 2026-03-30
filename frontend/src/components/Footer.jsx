import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Facebook, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    'Field Nursing',
    'In-Home Support',
    'Transportation',
    'Health Staffing',
    'DDA Support',
    'Veteran Support',
  ];

  return (
    <footer className="bg-fyne-text text-white">
      <div className="container-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6" data-testid="footer-logo">
              <div className="w-10 h-10 bg-fyne-primary rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-fyne-text" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-semibold text-white text-lg leading-tight">
                  Fyne Grace
                </span>
                <span className="text-xs text-white/70 leading-tight">
                  Health Services
                </span>
              </div>
            </Link>
            <p className="text-white/70 font-body text-sm leading-relaxed mb-6">
              Providing compassionate, community-focused healthcare support services 
              that empower individuals to live their best lives.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fyne-primary transition-colors"
                data-testid="social-facebook"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fyne-primary transition-colors"
                data-testid="social-linkedin"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fyne-primary transition-colors"
                data-testid="social-instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-white/70 hover:text-fyne-primary font-body text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-white/70 hover:text-fyne-primary font-body text-sm transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-fyne-primary flex-shrink-0 mt-0.5" />
                <span className="text-white/70 font-body text-sm">
                  123 Healthcare Avenue<br />
                  Suite 100<br />
                  City, State 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-fyne-primary flex-shrink-0" />
                <a 
                  href="tel:+1234567890" 
                  className="text-white/70 hover:text-fyne-primary font-body text-sm transition-colors"
                  data-testid="footer-phone"
                >
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-fyne-primary flex-shrink-0" />
                <a 
                  href="mailto:info@fynegrace.com" 
                  className="text-white/70 hover:text-fyne-primary font-body text-sm transition-colors"
                  data-testid="footer-email"
                >
                  info@fynegrace.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 font-body text-sm">
            {currentYear} Fyne Grace Health Services. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/50 hover:text-white/70 font-body text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/50 hover:text-white/70 font-body text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
