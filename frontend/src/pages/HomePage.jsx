import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Stethoscope, 
  Home as HomeIcon, 
  Car, 
  Users, 
  Shield, 
  Award,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const HomePage = () => {
  const services = [
    {
      icon: Stethoscope,
      title: 'Field Nursing',
      description: 'Professional nursing care delivered directly to your community and home settings.',
    },
    {
      icon: HomeIcon,
      title: 'In-Home Support',
      description: 'Compassionate daily living assistance to help maintain independence and quality of life.',
    },
    {
      icon: Car,
      title: 'Transportation',
      description: 'Safe, reliable medical transportation services to appointments and healthcare facilities.',
    },
    {
      icon: Users,
      title: 'Health Staffing',
      description: 'Qualified healthcare professionals ready to support your organization\'s needs.',
    },
    {
      icon: Shield,
      title: 'DDA Support',
      description: 'Specialized developmental disabilities administration services and support programs.',
    },
    {
      icon: Award,
      title: 'Veteran Support',
      description: 'Dedicated healthcare services honoring and supporting our veterans and their families.',
    },
  ];

  const stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '5,000+', label: 'Clients Served' },
    { value: '200+', label: 'Care Professionals' },
    { value: '98%', label: 'Satisfaction Rate' },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container-padding section-padding relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="overline-text mb-4 block" data-testid="hero-overline">
                Compassionate Care, Community Focus
              </span>
              <h1 className="heading-xl mb-6" data-testid="hero-title">
                Healthcare Support That{' '}
                <span className="text-fyne-primary">Feels Like Family</span>
              </h1>
              <p className="body-text mb-8 max-w-lg" data-testid="hero-description">
                At Fyne Grace Health Services, we believe everyone deserves access to 
                quality healthcare support. Our dedicated team brings warmth, expertise, 
                and genuine care to every interaction.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/services"
                  data-testid="hero-services-btn"
                  className="bg-fyne-primary text-fyne-text hover:bg-fyne-primary-hover rounded-full px-8 py-4 font-body font-semibold transition-all duration-300 flex items-center gap-2"
                >
                  Explore Our Services
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  data-testid="hero-contact-btn"
                  className="bg-white text-fyne-primary border border-fyne-border hover:bg-fyne-bg rounded-full px-8 py-4 font-body font-semibold transition-all duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/18459702/pexels-photo-18459702.jpeg"
                  alt="Caregiver interacting warmly with an elderly patient"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                  data-testid="hero-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-fyne-text/30 to-transparent" />
              </div>
              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -left-4 bottom-8 bg-white rounded-2xl p-4 shadow-lg hidden lg:flex items-center gap-3"
              >
                <div className="w-12 h-12 bg-fyne-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-fyne-primary" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-fyne-text">Trusted Care</p>
                  <p className="text-sm text-fyne-text-secondary">Since 2009</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-fyne-primary py-12">
        <div className="container-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="font-heading font-bold text-4xl md:text-5xl text-fyne-text mb-2">
                  {stat.value}
                </p>
                <p className="font-body text-fyne-text/70 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="overline-text mb-4 block">Our Mission</span>
              <h2 className="heading-lg mb-6" data-testid="mission-title">
                Empowering Communities Through Compassionate Care
              </h2>
              <p className="body-text mb-6">
                Fyne Grace Health Services is dedicated to enhancing the quality of life 
                for individuals and families in our community. We provide personalized 
                healthcare support services that promote independence, dignity, and well-being.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Person-centered care approach',
                  'Qualified and compassionate staff',
                  'Comprehensive support services',
                  'Community-focused partnerships',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-fyne-primary flex-shrink-0" />
                    <span className="font-body text-fyne-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                data-testid="mission-learn-more"
                className="inline-flex items-center gap-2 text-fyne-primary font-body font-semibold hover:gap-3 transition-all duration-300"
              >
                Learn More About Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1765896387377-e293914d1e69"
                alt="Two women laughing together indoors"
                className="rounded-3xl w-full h-[400px] object-cover"
                data-testid="mission-image"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#89cff0]/30 rounded-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-fyne-bg">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="overline-text mb-4 block">Our Services</span>
            <h2 className="heading-lg mb-6" data-testid="services-title">
              Comprehensive Healthcare Support
            </h2>
            <p className="body-text">
              From skilled nursing to transportation, we offer a full spectrum of 
              services designed to meet your unique healthcare needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="service-card bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                data-testid={`service-card-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="w-14 h-14 bg-fyne-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-fyne-primary" />
                </div>
                <h3 className="heading-md mb-3">{service.title}</h3>
                <p className="body-text">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/services"
              data-testid="view-all-services"
              className="inline-flex items-center gap-2 bg-fyne-primary text-fyne-text hover:bg-fyne-primary-hover rounded-full px-8 py-4 font-body font-semibold transition-all duration-300"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/2078266/pexels-photo-2078266.jpeg)' }}
        />
        <div className="absolute inset-0 bg-fyne-primary/90" />
        <div className="container-padding section-padding relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="heading-lg text-fyne-text mb-6" data-testid="cta-title">
              Ready to Experience Compassionate Care?
            </h2>
            <p className="text-fyne-text/80 font-body text-lg mb-8">
              Let us help you or your loved ones receive the quality healthcare support 
              you deserve. Contact us today to discuss your needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                data-testid="cta-contact-btn"
                className="bg-fyne-text text-white hover:bg-fyne-text/90 rounded-full px-8 py-4 font-body font-semibold transition-all duration-300"
              >
                Get Started Today
              </Link>
              <a
                href="tel:+1234567890"
                data-testid="cta-phone-btn"
                className="bg-transparent text-fyne-text border-2 border-fyne-text hover:bg-fyne-text hover:text-white rounded-full px-8 py-4 font-body font-semibold transition-all duration-300"
              >
                Call (123) 456-7890
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
