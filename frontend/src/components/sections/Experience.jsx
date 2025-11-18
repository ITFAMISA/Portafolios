import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaGraduationCap, FaMapMarkerAlt, FaCalendar } from 'react-icons/fa';
import SectionHeader from '@components/common/SectionHeader';
import { experiencesAPI, educationAPI } from '@api';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [education, setEducation] = useState([]);
  const [activeTab, setActiveTab] = useState('experience');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [expRes, eduRes] = await Promise.all([
        experiencesAPI.getAll(),
        educationAPI.getAll(),
      ]);
      setExperiences(expRes.data.data);
      setEducation(eduRes.data.data);
    } catch (error) {
      console.error('Failed to load experience data:', error);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <SectionHeader
          title="Experience & Education"
          subtitle="My professional journey"
        />

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-lg bg-dark-700 p-1">
            <button
              onClick={() => setActiveTab('experience')}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'experience'
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <FaBriefcase className="inline mr-2" />
              Experience
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'education'
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <FaGraduationCap className="inline mr-2" />
              Education
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div ref={ref} className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-500 via-purple-500 to-transparent"></div>

          {/* Items */}
          {activeTab === 'experience'
            ? experiences.map((exp, index) => (
                <TimelineItem
                  key={exp.id}
                  item={exp}
                  index={index}
                  inView={inView}
                  type="experience"
                />
              ))
            : education.map((edu, index) => (
                <TimelineItem
                  key={edu.id}
                  item={edu}
                  index={index}
                  inView={inView}
                  type="education"
                />
              ))}
        </div>
      </div>
    </section>
  );
};

const TimelineItem = ({ item, index, inView, type }) => {
  const isLeft = index % 2 === 0;

  const formatDate = (dateString) => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative flex items-center mb-16 ${
        isLeft ? 'flex-row' : 'flex-row-reverse'
      }`}
    >
      {/* Content */}
      <div className={`w-5/12 ${isLeft ? 'text-right pr-8' : 'text-left pl-8'}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="glass p-6 rounded-xl border border-white/10 hover:border-primary-500/50 transition-all hover:shadow-xl hover:shadow-primary-500/10"
        >
          {/* Title */}
          <h3 className="text-xl font-display font-bold mb-2">
            {type === 'experience' ? item.position : item.degree}
          </h3>

          {/* Company/Institution */}
          <p className="text-primary-400 font-semibold mb-2">
            {type === 'experience' ? item.company : item.institution}
          </p>

          {/* Field of Study */}
          {type === 'education' && item.field_of_study && (
            <p className="text-gray-400 text-sm mb-2">{item.field_of_study}</p>
          )}

          {/* Date */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-3 justify-end">
            <FaCalendar />
            <span>
              {formatDate(item.start_date)} - {formatDate(item.end_date)}
              {type === 'experience' && item.is_current && (
                <span className="ml-2 text-primary-400 font-semibold">(Current)</span>
              )}
            </span>
          </div>

          {/* Location */}
          {item.location && (
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-3 justify-end">
              <FaMapMarkerAlt />
              <span>{item.location}</span>
            </div>
          )}

          {/* Description */}
          {item.description && (
            <p className="text-gray-400 text-sm leading-relaxed">
              {item.description}
            </p>
          )}
        </motion.div>
      </div>

      {/* Center Icon */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-dark-900 border-4 border-primary-500 flex items-center justify-center z-10 shadow-lg shadow-primary-500/50">
        {type === 'experience' ? (
          <FaBriefcase className="text-primary-400" />
        ) : (
          <FaGraduationCap className="text-primary-400" />
        )}
      </div>

      {/* Empty Space */}
      <div className="w-5/12"></div>
    </motion.div>
  );
};

export default Experience;
