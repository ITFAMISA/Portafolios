import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionHeader from '@components/common/SectionHeader';
import { technologiesAPI } from '@api';

const Skills = () => {
  const [technologies, setTechnologies] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    loadTechnologies();
  }, []);

  const loadTechnologies = async () => {
    try {
      const response = await technologiesAPI.getAll();
      setTechnologies(response.data.data);
    } catch (error) {
      console.error('Failed to load technologies:', error);
    }
  };

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'frontend', label: 'Frontend' },
    { value: 'backend', label: 'Backend' },
    { value: 'database', label: 'Database' },
    { value: 'tools', label: 'Tools' },
  ];

  const filteredTechnologies =
    activeCategory === 'all'
      ? technologies
      : technologies.filter((tech) => tech.category === activeCategory);

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <SectionHeader
          title="Skills & Technologies"
          subtitle="The tools and technologies I use to bring ideas to life"
        />

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category.value
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/50'
                  : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Technologies Grid */}
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
        >
          {filteredTechnologies.map((tech, index) => (
            <SkillCard key={tech.id} tech={tech} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillCard = ({ tech, index, inView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="relative group"
    >
      <div className="bg-dark-800 border border-white/10 rounded-xl p-6 h-full flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:border-primary-500/50 group-hover:shadow-xl group-hover:shadow-primary-500/10">
        {/* Icon */}
        <div className="text-5xl mb-4 text-primary-400 group-hover:scale-110 transition-transform">
          <i className={tech.icon_class || 'fas fa-code'}></i>
        </div>

        {/* Name */}
        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-400 transition-colors">
          {tech.name}
        </h3>

        {/* Proficiency Bar */}
        <div className="w-full bg-dark-700 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: `${tech.proficiency_level}%` } : {}}
            transition={{ duration: 1, delay: index * 0.05 + 0.3 }}
            className="h-full bg-gradient-to-r from-primary-500 to-purple-600 rounded-full"
          />
        </div>

        {/* Proficiency Level */}
        <p className="text-xs text-gray-400 mt-2">{tech.proficiency_level}%</p>

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/0 via-primary-500/5 to-primary-500/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
      </div>
    </motion.div>
  );
};

export default Skills;
