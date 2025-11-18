import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaPaperPlane, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import SectionHeader from '@components/common/SectionHeader';
import Button from '@components/common/Button';
import { contactAPI } from '@api';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await contactAPI.sendMessage(data);
      toast.success(response.data.message || 'Message sent successfully!');
      reset();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <SectionHeader
          title="Get In Touch"
          subtitle="Let's work together on your next project"
        />

        <div className="grid md:grid-cols-2 gap-12" ref={ref}>
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-display font-bold mb-6">
              Let's talk about everything!
            </h3>
            <p className="text-gray-400 mb-8">
              Don't hesitate to reach out with the contact information below, or send a message using the form.
            </p>

            <div className="space-y-6">
              <ContactInfoItem
                icon={<FaEnvelope />}
                label="Email"
                value="john@example.com"
                href="mailto:john@example.com"
              />
              <ContactInfoItem
                icon={<FaPhone />}
                label="Phone"
                value="+1 (555) 123-4567"
                href="tel:+15551234567"
              />
              <ContactInfoItem
                icon={<FaMapMarkerAlt />}
                label="Location"
                value="San Francisco, CA"
              />
            </div>

            {/* Decorative Element */}
            <div className="mt-12 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl blur-2xl opacity-20"></div>
              <div className="relative glass p-8 rounded-2xl">
                <p className="text-lg font-semibold mb-2">Available for freelance work</p>
                <p className="text-gray-400">
                  I'm currently available for freelance projects. Let's create something amazing together!
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2">Name *</label>
                <input
                  {...register('name', {
                    required: 'Name is required',
                    maxLength: { value: 100, message: 'Name is too long' },
                  })}
                  type="text"
                  className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">Email *</label>
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  type="email"
                  className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input
                  {...register('subject', {
                    maxLength: { value: 200, message: 'Subject is too long' },
                  })}
                  type="text"
                  className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
                  placeholder="What's this about?"
                />
                {errors.subject && (
                  <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium mb-2">Message *</label>
                <textarea
                  {...register('message', {
                    required: 'Message is required',
                    minLength: { value: 10, message: 'Message is too short (min 10 characters)' },
                    maxLength: { value: 5000, message: 'Message is too long (max 5000 characters)' },
                  })}
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg bg-dark-700 border border-white/10 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                icon={<FaPaperPlane />}
                loading={loading}
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactInfoItem = ({ icon, label, value, href }) => {
  const content = (
    <div className="flex items-start gap-4 group cursor-pointer">
      <div className="w-12 h-12 rounded-full bg-primary-600/20 flex items-center justify-center text-primary-400 group-hover:bg-primary-600 group-hover:text-white transition-all">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400 mb-1">{label}</p>
        <p className="font-medium group-hover:text-primary-400 transition-colors">
          {value}
        </p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
};

export default Contact;
