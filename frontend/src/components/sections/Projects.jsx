import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import SectionHeader from '@components/common/SectionHeader';
import Button from '@components/common/Button';
import Card from '@components/common/Card';
import { projectsAPI } from '@api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projectsRes, categoriesRes] = await Promise.all([
        projectsAPI.getAll(),
        projectsAPI.getCategories(),
      ]);
      setProjects(projectsRes.data.data);
      setCategories(['all', ...categoriesRes.data.data]);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <SectionHeader
          title="Featured Projects"
          subtitle="Some of my recent work"
        />

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all capitalize ${
                activeCategory === category
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/50'
                  : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <Card className="h-full overflow-hidden">
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          {project.featured_image ? (
            <img
              src={`${import.meta.env.VITE_UPLOADS_URL}${project.featured_image}`}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-500/20 to-purple-600/20 flex items-center justify-center">
              <span className="text-6xl opacity-50">🚀</span>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>

          {/* Featured Badge */}
          {project.is_featured && (
            <div className="absolute top-4 right-4 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Featured
            </div>
          )}

          {/* Category */}
          <div className="absolute bottom-4 left-4">
            <span className="glass px-3 py-1 rounded-full text-xs font-medium">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-400 mb-4 line-clamp-2">{project.description}</p>

          {/* Technologies */}
          {project.technologies && (
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.split(',').slice(0, 3).map((tech, i) => (
                <span
                  key={i}
                  className="text-xs bg-dark-700 text-primary-400 px-2 py-1 rounded"
                >
                  {tech.trim()}
                </span>
              ))}
              {project.technologies.split(',').length > 3 && (
                <span className="text-xs text-gray-500">
                  +{project.technologies.split(',').length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Links */}
          <div className="flex gap-3">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors"
              >
                <FaGithub /> Code
              </a>
            )}
            {project.project_url && (
              <a
                href={project.project_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 50 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-dark-800 border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-dark-700 hover:bg-dark-600 flex items-center justify-center text-gray-400 hover:text-white transition-all z-10"
          >
            <FaTimes />
          </button>

          {/* Image */}
          {project.featured_image && (
            <div className="relative h-96">
              <img
                src={`${import.meta.env.VITE_UPLOADS_URL}${project.featured_image}`}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-800 to-transparent"></div>
            </div>
          )}

          {/* Content */}
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-display font-bold mb-2">
                  {project.title}
                </h2>
                <span className="text-primary-400">{project.category}</span>
              </div>
              {project.is_featured && (
                <span className="bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Featured
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-400 mb-6 leading-relaxed">
              {project.long_description || project.description}
            </p>

            {/* Technologies */}
            {project.technologies && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.split(',').map((tech, i) => (
                    <span
                      key={i}
                      className="bg-dark-700 text-primary-400 px-3 py-1 rounded-lg text-sm"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            <div className="flex flex-wrap gap-4">
              {project.github_url && (
                <Button
                  variant="outline"
                  icon={<FaGithub />}
                  onClick={() => window.open(project.github_url, '_blank')}
                >
                  View Code
                </Button>
              )}
              {project.project_url && (
                <Button
                  variant="primary"
                  icon={<FaExternalLinkAlt />}
                  onClick={() => window.open(project.project_url, '_blank')}
                >
                  Live Demo
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Projects;
