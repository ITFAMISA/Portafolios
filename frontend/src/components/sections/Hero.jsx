import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaArrowDown, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import gsap from 'gsap';
import Button from '@components/common/Button';
import { personalInfoAPI, socialLinksAPI } from '@api';

const Hero = () => {
  const [personalInfo, setPersonalInfo] = useState(null);
  const [socialLinks, setSocialLinks] = useState([]);
  const titleRef = useRef(null);

  useEffect(() => {
    loadData();
    animateTitle();
  }, []);

  const loadData = async () => {
    try {
      const [infoRes, socialRes] = await Promise.all([
        personalInfoAPI.get(),
        socialLinksAPI.getAll(),
      ]);
      setPersonalInfo(infoRes.data.data);
      setSocialLinks(socialRes.data.data);
    } catch (error) {
      console.error('Failed to load hero data:', error);
    }
  };

  const animateTitle = () => {
    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll('.char');
      gsap.from(chars, {
        opacity: 0,
        y: 50,
        rotationX: -90,
        stagger: 0.05,
        duration: 1,
        ease: 'back.out(1.7)',
        delay: 0.5,
      });
    }
  };

  const splitText = (text) => {
    return text.split('').map((char, index) => (
      <span key={index} className="char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-dark-900 to-purple-900/20"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>

        {/* Animated Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center">
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary-400 text-lg md:text-xl mb-4 font-medium"
          >
            Hi, I'm
          </motion.p>

          {/* Name */}
          <h1
            ref={titleRef}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 perspective-1000"
          >
            {personalInfo?.full_name ? splitText(personalInfo.full_name) : 'Developer'}
          </h1>

          {/* Title/Role */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-2xl md:text-4xl lg:text-5xl font-display font-semibold mb-8"
          >
            <span className="text-gradient">
              {personalInfo?.title || 'Full-Stack Developer'}
            </span>
          </motion.h2>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-12"
          >
            {personalInfo?.bio || 'Creating beautiful and functional web experiences'}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Get In Touch
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex items-center justify-center gap-6"
          >
            {socialLinks.slice(0, 4).map((link, index) => (
              <motion.a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6 + index * 0.1 }}
                whileHover={{ scale: 1.2, y: -5 }}
                className="w-12 h-12 rounded-full bg-dark-700 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary-400 hover:border-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/50"
              >
                <i className={link.icon_class}></i>
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{
              opacity: { delay: 2 },
              y: { duration: 2, repeat: Infinity },
            }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <FaArrowDown className="text-primary-400 text-2xl animate-bounce" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
