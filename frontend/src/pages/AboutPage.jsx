import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Target, Eye, Users, Award, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We approach every interaction with genuine care and empathy, treating each person as family.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in healthcare delivery, continuously improving our services.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We are deeply rooted in our community, building lasting relationships and partnerships.',
    },
    {
      icon: Clock,
      title: 'Reliability',
      description: 'We show up when needed, providing consistent and dependable care you can count on.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-fyne-bg">
        <div className="container-padding section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="overline-text mb-4 block" data-testid="about-overline">
                About Fyne Grace
              </span>
              <h1 className="heading-xl mb-6" data-testid="about-title">
                Dedicated to{' '}
                <span className="text-fyne-primary">Compassionate Care</span>
              </h1>
              <p className="body-text mb-6">
                Fyne Grace Health Services was founded with a clear purpose: to provide 
                quality, compassionate healthcare support for families and individuals 
                throughout our community. We believe everyone deserves access to 
                personalized care that treats them like family.
              </p>
              <p className="body-text">
                Our team of dedicated healthcare professionals brings expertise, warmth, 
                and genuine care to every person we serve. We're committed to making 
                a meaningful difference in the lives of those who trust us with their care.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1765896387377-e293914d1e69"
                alt="Two women laughing together indoors"
                className="rounded-3xl w-full h-[400px] lg:h-[500px] object-cover shadow-xl"
                data-testid="about-hero-image"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-fyne-secondary rounded-3xl p-10 text-white"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4" data-testid="mission-heading">
                Our Mission
              </h3>
              <p className="text-white/90 font-body leading-relaxed">
                To enhance the quality of life for individuals and families by providing 
                exceptional, person-centered healthcare support services that promote 
                independence, dignity, and well-being within our community.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-fyne-primary rounded-3xl p-10"
            >
              <div className="w-14 h-14 bg-fyne-text/10 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-fyne-text" />
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-fyne-text" data-testid="vision-heading">
                Our Vision
              </h3>
              <p className="text-fyne-text/80 font-body leading-relaxed">
                To be the most trusted healthcare support partner in our community, 
                recognized for our unwavering commitment to compassionate care, 
                innovation, and positive impact on the lives we touch.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-fyne-bg">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="overline-text mb-4 block">Our Values</span>
            <h2 className="heading-lg mb-6" data-testid="values-title">
              The Principles That Guide Us
            </h2>
            <p className="body-text">
              Our core values shape every interaction and decision, ensuring we 
              deliver the highest quality care to those we serve.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                data-testid={`value-card-${value.title.toLowerCase()}`}
              >
                <div className="w-16 h-16 bg-fyne-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-fyne-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-fyne-text mb-3">
                  {value.title}
                </h3>
                <p className="text-fyne-text-secondary font-body text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-fyne-bg">
        <div className="container-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="overline-text mb-4 block">Why Choose Us</span>
              <h2 className="heading-lg mb-6" data-testid="why-choose-title">
                What Sets Fyne Grace Apart
              </h2>
              <p className="body-text mb-8">
                We understand that choosing a healthcare support provider is an important 
                decision. Here's why families trust Fyne Grace with their care needs.
              </p>
              <ul className="space-y-4">
                {[
                  'Licensed and certified healthcare professionals',
                  'Personalized care plans tailored to individual needs',
                  '24/7 support and emergency response',
                  'Strong community partnerships and resources',
                  'Transparent communication and regular updates',
                  'Culturally sensitive and inclusive care',
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-fyne-primary flex-shrink-0 mt-0.5" />
                    <span className="font-body text-fyne-text-secondary">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/9893512/pexels-photo-9893512.jpeg"
                alt="Nurse assisting an elderly man"
                className="rounded-3xl w-full h-[500px] object-cover"
                data-testid="why-choose-image"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-fyne-accent/20 rounded-3xl -z-10" />
            </motion.div>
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
            <h2 className="heading-lg text-fyne-text mb-6" data-testid="about-cta-title">
              Join Our Family of Care
            </h2>
            <p className="text-fyne-text/80 font-body text-lg mb-8">
              Whether you're seeking care for yourself or a loved one, or looking 
              to join our team of dedicated professionals, we'd love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                data-testid="about-cta-contact"
                className="bg-fyne-text text-white hover:bg-fyne-text/90 rounded-full px-8 py-4 font-body font-semibold transition-all duration-300 flex items-center gap-2"
              >
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/services"
                data-testid="about-cta-services"
                className="bg-transparent text-fyne-text border-2 border-fyne-text hover:bg-fyne-text hover:text-white rounded-full px-8 py-4 font-body font-semibold transition-all duration-300"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
