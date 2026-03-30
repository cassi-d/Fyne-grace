import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await axios.post(`${API}/contact`, formData);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      setError('Failed to submit form. Please try again.');
      console.error('Contact form error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '(123) 456-7890',
      link: 'tel:+1234567890',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@fynegrace.com',
      link: 'mailto:info@fynegrace.com',
    },
    {
      icon: MapPin,
      title: 'Address',
      content: '123 Healthcare Avenue, Suite 100, City, State 12345',
      link: '#',
    },
    {
      icon: Clock,
      title: 'Hours',
      content: 'Mon-Fri: 8am-6pm, Sat: 9am-1pm',
      link: null,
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
            <span className="overline-text mb-4 block" data-testid="contact-overline">
              Contact Us
            </span>
            <h1 className="heading-xl mb-6" data-testid="contact-title">
              Let's Start a{' '}
              <span className="text-fyne-primary">Conversation</span>
            </h1>
            <p className="body-text">
              Have questions about our services? We're here to help. Reach out to us 
              and a member of our team will get back to you promptly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <h2 className="heading-md mb-8" data-testid="contact-info-title">
                Get in Touch
              </h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-fyne-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-5 h-5 text-fyne-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-fyne-text mb-1">
                        {info.title}
                      </h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-fyne-text-secondary font-body text-sm hover:text-fyne-primary transition-colors"
                          data-testid={`contact-info-${info.title.toLowerCase()}`}
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-fyne-text-secondary font-body text-sm">
                          {info.content}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-10 rounded-3xl overflow-hidden h-[250px] bg-fyne-bg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.2799198932!2d-74.25987584510595!3d40.69767006358627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1635786994961!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Office Location"
                  data-testid="contact-map"
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-fyne-bg rounded-3xl p-8 md:p-10">
                <h2 className="heading-md mb-2" data-testid="form-title">
                  Send Us a Message
                </h2>
                <p className="body-text mb-8">
                  Fill out the form below and we'll respond within 24 hours.
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                    data-testid="form-success"
                  >
                    <div className="w-20 h-20 bg-fyne-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-fyne-primary" />
                    </div>
                    <h3 className="heading-md mb-3">Thank You!</h3>
                    <p className="body-text mb-6">
                      Your message has been received. We'll get back to you soon.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-fyne-primary text-fyne-text hover:bg-fyne-primary-hover rounded-full px-8 py-3"
                      data-testid="send-another-btn"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-fyne-text font-body font-medium">
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="rounded-xl border-fyne-border focus:ring-2 focus:ring-fyne-primary/20 focus:border-fyne-primary h-12"
                          placeholder="John Doe"
                          data-testid="input-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-fyne-text font-body font-medium">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="rounded-xl border-fyne-border focus:ring-2 focus:ring-fyne-primary/20 focus:border-fyne-primary h-12"
                          placeholder="john@example.com"
                          data-testid="input-email"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-fyne-text font-body font-medium">
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="rounded-xl border-fyne-border focus:ring-2 focus:ring-fyne-primary/20 focus:border-fyne-primary h-12"
                          placeholder="(123) 456-7890"
                          data-testid="input-phone"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-fyne-text font-body font-medium">
                          Subject *
                        </Label>
                        <Input
                          id="subject"
                          name="subject"
                          type="text"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="rounded-xl border-fyne-border focus:ring-2 focus:ring-fyne-primary/20 focus:border-fyne-primary h-12"
                          placeholder="How can we help?"
                          data-testid="input-subject"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-fyne-text font-body font-medium">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="rounded-xl border-fyne-border focus:ring-2 focus:ring-fyne-primary/20 focus:border-fyne-primary min-h-[150px] resize-none"
                        placeholder="Tell us about your needs..."
                        data-testid="input-message"
                      />
                    </div>

                    {error && (
                      <p className="text-red-500 text-sm font-body" data-testid="form-error">
                        {error}
                      </p>
                    )}

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-fyne-primary text-fyne-text hover:bg-fyne-primary-hover rounded-full py-4 font-body font-semibold transition-all duration-300 flex items-center justify-center gap-2 h-14"
                      data-testid="submit-btn"
                    >
                      {isSubmitting ? (
                        'Sending...'
                      ) : (
                        <>
                          Send Message
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ-style CTA */}
      <section className="section-padding bg-fyne-bg">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="heading-lg mb-6" data-testid="faq-title">
              Prefer to Talk?
            </h2>
            <p className="body-text mb-8">
              Sometimes it's easier to discuss your needs over the phone. 
              Our team is ready to answer your questions.
            </p>
            <a
              href="tel:+1234567890"
              className="inline-flex items-center gap-3 bg-fyne-primary text-fyne-text hover:bg-fyne-primary-hover rounded-full px-8 py-4 font-body font-semibold transition-all duration-300"
              data-testid="call-cta-btn"
            >
              <Phone className="w-5 h-5" />
              Call (123) 456-7890
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
