import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import Navbar from '@components/common/Navbar';
import Footer from '@components/common/Footer';
import Button from '@components/common/Button';
import Loader from '@components/common/Loader';
import { projectsAPI } from '@api';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProject();
  }, [id]);

  const loadProject = async () => {
    try {
      const response = await projectsAPI.getById(id);
      setProject(response.data.data);
    } catch (error) {
      console.error('Failed to load project:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900">
        <Navbar />
        <div className="container-custom py-20">
          <Loader size="lg" text="Loading project..." />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-dark-900">
        <Navbar />
        <div className="container-custom py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container-custom">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Button
              variant="ghost"
              icon={<FaArrowLeft />}
              onClick={() => navigate('/#projects')}
            >
              Back to Projects
            </Button>
          </motion.div>

          {/* Project Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
              {project.title}
            </h1>
            <p className="text-xl text-gray-400 mb-6">{project.description}</p>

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
          </motion.div>

          {/* Featured Image */}
          {project.featured_image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <img
                src={`${import.meta.env.VITE_UPLOADS_URL}${project.featured_image}`}
                alt={project.title}
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          )}

          {/* Project Details */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-display font-bold mb-4">About This Project</h2>
                <p className="text-gray-400 leading-relaxed">
                  {project.long_description || project.description}
                </p>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Technologies */}
              {project.technologies && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass p-6 rounded-xl"
                >
                  <h3 className="text-lg font-semibold mb-4">Technologies</h3>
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
                </motion.div>
              )}

              {/* Category */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass p-6 rounded-xl"
              >
                <h3 className="text-lg font-semibold mb-2">Category</h3>
                <p className="text-primary-400">{project.category}</p>
              </motion.div>

              {/* Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass p-6 rounded-xl"
              >
                <h3 className="text-lg font-semibold mb-2">Status</h3>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm capitalize ${
                    project.status === 'completed'
                      ? 'bg-green-500/20 text-green-400'
                      : project.status === 'in_progress'
                      ? 'bg-yellow-500/20 text-yellow-400'
                      : 'bg-blue-500/20 text-blue-400'
                  }`}
                >
                  {project.status.replace('_', ' ')}
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
