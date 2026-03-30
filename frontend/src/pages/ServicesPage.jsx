import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Home as HomeIcon, 
  Car, 
  Users, 
  Shield, 
  Award,
  ArrowRight,
  CheckCircle2,
  Phone
} from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      id: 'field-nursing',
      icon: Stethoscope,
      title: 'Field Nursing',
      description: 'Professional nursing care delivered directly to your community and home settings.',
      image: 'https://images.unsplash.com/photo-1770134223774-13b735e29201',
      features: [
        'Skilled nursing assessments',
        'Medication management',
        'Wound care and treatment',
        'Health monitoring and education',
        'Chronic disease management',
        'Post-surgical care',
      ],
    },
    {
      id: 'in-home-support',
      icon: HomeIcon,
      title: 'In-Home Support',
      description: 'Compassionate daily living assistance to help maintain independence and quality of life.',
      image: 'https://images.pexels.com/photos/9893512/pexels-photo-9893512.jpeg',
      features: [
        'Personal care assistance',
        'Meal preparation',
        'Light housekeeping',
        'Companionship services',
        'Medication reminders',
        'Mobility assistance',
      ],
    },
    {
      id: 'transportation',
      icon: Car,
      title: 'Transportation',
      description: 'Safe, reliable medical transportation services to appointments and healthcare facilities.',
      image: 'https://images.unsplash.com/photo-1758219944702-29211c7afc24',
      features: [
        'Medical appointment transportation',
        'Wheelchair accessible vehicles',
        'Door-to-door service',
        'Prescription pickup',
        'Hospital discharge transport',
        'Scheduled recurring trips',
      ],
    },
    {
      id: 'health-staffing',
      icon: Users,
      title: 'Health Staffing',
      description: 'Qualified healthcare professionals ready to support your organization\'s needs.',
      image: 'https://images.unsplash.com/photo-1770134223774-13b735e29201',
      features: [
        'Temporary staffing solutions',
        'Permanent placement',
        'CNAs and LPNs',
        'Registered Nurses',
        'Healthcare administrators',
        'Flexible scheduling options',
      ],
    },
    {
      id: 'dda-support',
      icon: Shield,
      title: 'DDA Support',
      description: 'Specialized developmental disabilities administration services and support programs.',
      image: 'https://images.pexels.com/photos/9893512/pexels-photo-9893512.jpeg',
      features: [
        'Community integration support',
        'Life skills development',
        'Behavioral support services',
        'Respite care',
        'Day program services',
        'Employment assistance',
      ],
    },
    {
      id: 'veteran-support',
      icon: Award,
      title: 'Veteran Support',
      description: 'Dedicated healthcare services honoring and supporting our veterans and their families.',
      image: 'https://images.pexels.com/photos/7468041/pexels-photo-7468041.jpeg',
      features: [
        'VA benefits navigation',
        'In-home veteran care',
        'Mental health support',
        'Caregiver support programs',
        'Community resources coordination',
        'Specialized veteran services',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-fyne-bg">
        <div className="container-padding section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="overline-text mb-4 block" data-testid="services-overline">
              Our Services
            </span>
            <h1 className="heading-xl mb-6" data-testid="services-title">
              Comprehensive{' '}
              <span className="text-fyne-primary">Healthcare Support</span>
            </h1>
            <p className="body-text">
              From skilled nursing to veteran support, we offer a full spectrum of 
              services designed to meet your unique healthcare needs with compassion 
              and professionalism.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                data-testid={`service-section-${service.id}`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-fyne-primary/10 rounded-2xl flex items-center justify-center">
                      <service.icon className="w-7 h-7 text-fyne-primary" />
                    </div>
                    <h2 className="heading-md">{service.title}</h2>
                  </div>
                  <p className="body-text mb-8">{service.description}</p>
                  <div className="grid sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-fyne-primary flex-shrink-0" />
                        <span className="font-body text-sm text-fyne-text-secondary">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    data-testid={`service-contact-${service.id}`}
                    className="inline-flex items-center gap-2 bg-fyne-primary text-fyne-text hover:bg-fyne-primary-hover rounded-full px-6 py-3 font-body font-semibold text-sm transition-all duration-300"
                  >
                    Inquire About This Service
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="rounded-3xl w-full h-[350px] lg:h-[400px] object-cover shadow-lg"
                    />
                    <div 
                      className={`absolute w-32 h-32 rounded-3xl -z-10 ${
                        index % 2 === 0 
                          ? '-bottom-4 -right-4 bg-fyne-secondary/20' 
                          : '-bottom-4 -left-4 bg-fyne-accent/20'
                      }`} 
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-fyne-bg">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="overline-text mb-4 block">How It Works</span>
            <h2 className="heading-lg mb-6" data-testid="process-title">
              Getting Started Is Easy
            </h2>
            <p className="body-text">
              We've simplified the process to help you access the care you need 
              as quickly and smoothly as possible.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                description: 'Contact us to discuss your needs. We\'ll listen carefully and answer all your questions.',
              },
              {
                step: '02',
                title: 'Care Assessment',
                description: 'Our team will conduct a thorough assessment to create a personalized care plan.',
              },
              {
                step: '03',
                title: 'Begin Services',
                description: 'Start receiving quality care from our dedicated team of healthcare professionals.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-3xl p-8 h-full shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                  <span className="text-6xl font-heading font-bold text-fyne-primary/10">
                    {item.step}
                  </span>
                  <h3 className="heading-md mt-2 mb-3">{item.title}</h3>
                  <p className="body-text">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-fyne-border" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-fyne-primary">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="heading-lg text-fyne-text mb-6" data-testid="services-cta-title">
              Ready to Experience Our Care?
            </h2>
            <p className="text-fyne-text/80 font-body text-lg mb-8">
              Contact us today to learn more about our services and how we can 
              support you or your loved ones.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                data-testid="services-cta-contact"
                className="bg-fyne-text text-white hover:bg-fyne-text/90 rounded-full px-8 py-4 font-body font-semibold transition-all duration-300 flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:+1234567890"
                data-testid="services-cta-phone"
                className="bg-transparent text-fyne-text border-2 border-fyne-text hover:bg-fyne-text hover:text-white rounded-full px-8 py-4 font-body font-semibold transition-all duration-300 flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                (123) 456-7890
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
