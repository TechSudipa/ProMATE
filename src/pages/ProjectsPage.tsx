import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Users, Clock, ArrowRight, Plus, BookOpen } from 'lucide-react';

interface ProjectsPageProps {
  isLoggedIn: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
}

const ProjectsPage: React.FC<ProjectsPageProps> = ({ isLoggedIn, setIsAuthModalOpen }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const domains = ['All', 'Machine Learning', 'Web Development', 'Mobile Apps', 'Data Science', 'Cybersecurity', 'Blockchain', 'IoT'];

  const projects = [
    {
      id: 1,
      title: 'AI-Powered Learning Assistant',
      description: 'Building an intelligent tutoring system that adapts to individual learning styles using machine learning algorithms.',
      domains: ['Machine Learning', 'Web Development'],
      teamSize: '3-5 members',
      timeCommitment: '10-15 hrs/week',
      duration: '4 months',
      author: 'Sarah Chen',
      university: 'MIT',
      requirements: ['Python', 'TensorFlow', 'React'],
      status: 'Recruiting',
      applicants: 12,
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Sustainable Campus Tracker',
      description: 'IoT-based system to monitor and optimize energy consumption across university campus buildings.',
      domains: ['IoT', 'Data Science'],
      teamSize: '4-6 members',
      timeCommitment: '12-18 hrs/week',
      duration: '6 months',
      author: 'Michael Rodriguez',
      university: 'Stanford',
      requirements: ['Arduino', 'Python', 'AWS'],
      status: 'Active',
      applicants: 8,
      posted: '5 days ago'
    },
    {
      id: 3,
      title: 'Decentralized Student Marketplace',
      description: 'Blockchain-based platform for students to buy, sell, and trade textbooks and study materials securely.',
      domains: ['Blockchain', 'Web Development'],
      teamSize: '3-4 members',
      timeCommitment: '8-12 hrs/week',
      duration: '5 months',
      author: 'Emily Davis',
      university: 'UC Berkeley',
      requirements: ['Solidity', 'React', 'Node.js'],
      status: 'Recruiting',
      applicants: 15,
      posted: '1 week ago'
    },
    {
      id: 4,
      title: 'Mental Health Support Chatbot',
      description: 'AI-powered chatbot providing 24/7 mental health support and resources for university students.',
      domains: ['Machine Learning', 'Mobile Apps'],
      teamSize: '2-4 members',
      timeCommitment: '10-14 hrs/week',
      duration: '3 months',
      author: 'David Kim',
      university: 'Harvard',
      requirements: ['NLP', 'Flutter', 'Firebase'],
      status: 'Recruiting',
      applicants: 20,
      posted: '3 days ago'
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = selectedDomain === 'All' || project.domains.includes(selectedDomain);
    return matchesSearch && matchesDomain;
  });

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 p-8 bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg max-w-md"
        >
          <BookOpen className="h-16 w-16 mx-auto text-indigo-600" />
          <h2 className="text-3xl font-bold text-gray-900">Explore Projects</h2>
          <p className="text-gray-600">Login to discover amazing project opportunities and start collaborating with talented peers.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsAuthModalOpen(true)}
            className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold rounded-xl shadow-lg"
          >
            Login to Continue
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Project <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Opportunities</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover exciting projects, collaborate with talented peers, and build something amazing together.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="h-5 w-5" />
            <span>Create New Project</span>
          </motion.button>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-8 border border-white/20"
        >
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Domain Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              >
                {domains.map(domain => (
                  <option key={domain} value={domain}>{domain}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 overflow-hidden"
              >
                <div className="p-6 space-y-4">
                  {/* Status Badge */}
                  <div className="flex justify-between items-start">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.status === 'Recruiting' 
                        ? 'bg-green-100 text-green-700 border border-green-200' 
                        : 'bg-blue-100 text-blue-700 border border-blue-200'
                    }`}>
                      {project.status}
                    </span>
                    <span className="text-sm text-gray-500">{project.posted}</span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Domains */}
                  <div className="flex flex-wrap gap-1">
                    {project.domains.map((domain, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gradient-to-r from-indigo-100 to-pink-100 text-indigo-700 rounded-lg text-xs font-medium"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>

                  {/* Requirements */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-700">Required Skills:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.requirements.map((req, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs"
                        >
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{project.teamSize}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{project.timeCommitment}</span>
                    </div>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">{project.author}</p>
                      <p className="text-gray-600">{project.university}</p>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                      <p>{project.applicants} applicants</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3 pt-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-2 bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                      Request to Join
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-white/60 text-gray-700 text-sm font-medium rounded-xl border border-gray-200 hover:bg-white/80 transition-all flex items-center space-x-1"
                    >
                      <span>View</span>
                      <ArrowRight className="h-3 w-3" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search criteria or create a new project</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreateModal(true)}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold rounded-xl shadow-lg"
            >
              Create New Project
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;