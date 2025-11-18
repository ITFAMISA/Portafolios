import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaProjectDiagram,
  FaEnvelope,
  FaCode,
  FaBriefcase,
  FaChartLine,
} from 'react-icons/fa';
import AdminLayout from '@components/admin/AdminLayout';
import Card from '@components/common/Card';
import { projectsAPI, contactAPI, technologiesAPI, experiencesAPI } from '@api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    projects: 0,
    technologies: 0,
    experiences: 0,
    unreadMessages: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [projectsRes, techRes, expRes, messagesRes] = await Promise.all([
        projectsAPI.getAll(),
        technologiesAPI.getAll(),
        experiencesAPI.getAll(),
        contactAPI.getUnreadCount(),
      ]);

      setStats({
        projects: projectsRes.data.count,
        technologies: techRes.data.count,
        experiences: expRes.data.count,
        unreadMessages: messagesRes.data.data.count,
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.projects,
      icon: <FaProjectDiagram />,
      color: 'from-blue-500 to-cyan-500',
      link: '/admin/projects',
    },
    {
      title: 'Technologies',
      value: stats.technologies,
      icon: <FaCode />,
      color: 'from-purple-500 to-pink-500',
      link: '/admin/technologies',
    },
    {
      title: 'Experiences',
      value: stats.experiences,
      icon: <FaBriefcase />,
      color: 'from-green-500 to-emerald-500',
      link: '/admin/experiences',
    },
    {
      title: 'Unread Messages',
      value: stats.unreadMessages,
      icon: <FaEnvelope />,
      color: 'from-orange-500 to-red-500',
      link: '/admin/messages',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here's your portfolio overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => (
            <Link key={stat.title} to={stat.link}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-xl`}
                    >
                      {stat.icon}
                    </div>
                    <FaChartLine className="text-gray-400" />
                  </div>
                  <h3 className="text-gray-400 text-sm mb-1">{stat.title}</h3>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </Card>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-xl font-display font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/admin/projects"
              className="p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-all text-center"
            >
              <FaProjectDiagram className="text-2xl text-primary-400 mx-auto mb-2" />
              <p className="text-sm">Manage Projects</p>
            </Link>
            <Link
              to="/admin/technologies"
              className="p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-all text-center"
            >
              <FaCode className="text-2xl text-primary-400 mx-auto mb-2" />
              <p className="text-sm">Edit Skills</p>
            </Link>
            <Link
              to="/admin/messages"
              className="p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-all text-center"
            >
              <FaEnvelope className="text-2xl text-primary-400 mx-auto mb-2" />
              <p className="text-sm">View Messages</p>
            </Link>
            <Link
              to="/admin/settings"
              className="p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-all text-center"
            >
              <FaBriefcase className="text-2xl text-primary-400 mx-auto mb-2" />
              <p className="text-sm">Settings</p>
            </Link>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
