import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaDownload } from 'react-icons/fa';
import SectionHeader from '@components/common/SectionHeader';
import Button from '@components/common/Button';
import { personalInfoAPI } from '@api';

const About = () => {
  const [personalInfo, setPersonalInfo] = useState(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    loadPersonalInfo();
  }, []);

  const loadPersonalInfo = async () => {
    try {
      const response = await personalInfoAPI.get();
      setPersonalInfo(response.data.data);
    } catch (error) {
      console.error('Failed to load personal info:', error);
    }
  };

  const stats = [
    {
      label: 'Years Experience',
      value: personalInfo?.years_experience || 0,
      suffix: '+',
    },
    {
      label: 'Projects Completed',
      value: personalInfo?.projects_completed || 0,
      suffix: '+',
    },
    {
      label: 'Happy Clients',
      value: personalInfo?.clients_served || 0,
      suffix: '+',
    },
  ];

  return (
    <section id="about" className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <SectionHeader
          title="About Me"
          subtitle="Get to know me better"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center" ref={ref}>
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Decorative Elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl opacity-20 blur-2xl"></div>

              {/* Profile Image */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden border-4 border-primary-500/30 shadow-2xl shadow-primary-500/20"
              >
                {personalInfo?.profile_image ? (
                  <img
                    src={`${import.meta.env.VITE_UPLOADS_URL}${personalInfo.profile_image}`}
                    alt={personalInfo.full_name}
                    className="w-full h-auto object-cover"
                  />
                ) : (
                  <div className="w-full aspect-square bg-gradient-to-br from-primary-500/20 to-purple-600/20 flex items-center justify-center">
                    <span className="text-6xl text-gray-400">👨‍💻</span>
                  </div>
                )}
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl p-4 shadow-xl"
              >
                <p className="text-sm font-semibold">Available for Work</p>
                <p className="text-xs text-gray-200">Let's collaborate!</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-3xl font-display font-bold mb-4">
              {personalInfo?.full_name || 'Developer'}
            </h3>
            <p className="text-xl text-primary-400 mb-6">
              {personalInfo?.title || 'Full-Stack Developer'}
            </p>

            <div className="space-y-4 text-gray-400 mb-8">
              <p>
                {personalInfo?.long_bio ||
                  `I'm a passionate full-stack developer with expertise in building modern web applications.
                  With a strong foundation in both frontend and backend technologies, I create seamless user
                  experiences backed by robust server architecture.`}
              </p>
              <p>
                My passion lies in solving complex problems and delivering high-quality solutions that make a difference.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                    <CountUp end={stat.value} duration={2} inView={inView} />
                    {stat.suffix}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Download CV Button */}
            {personalInfo?.resume_url && (
              <Button
                variant="primary"
                icon={<FaDownload />}
                onClick={() => window.open(personalInfo.resume_url, '_blank')}
              >
                Download CV
              </Button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// CountUp Component
const CountUp = ({ end, duration, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [end, duration, inView]);

  return <span>{count}</span>;
};

export default About;
