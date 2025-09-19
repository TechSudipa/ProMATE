import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit, Mail, MapPin, Calendar, Award, BookOpen, Users, X } from 'lucide-react';

interface ProfilePageProps {
  isLoggedIn: boolean;
  user: any;
  setIsAuthModalOpen: (open: boolean) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ isLoggedIn, user, setIsAuthModalOpen }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Alex Johnson',
    email: user?.email || 'alex.johnson@university.edu',
    university: 'Stanford University',
    year: 'Senior',
    major: 'Computer Science',
    bio: 'Passionate about AI/ML and full-stack development. Looking to collaborate on innovative projects that make a real impact.',
    skills: ['Machine Learning', 'React', 'Python', 'Node.js', 'TensorFlow', 'AWS'],
    location: 'Palo Alto, CA',
    joinDate: 'September 2024'
  });

  const currentProjects = [
    {
      title: 'AI-Powered Study Assistant',
      description: 'Building an intelligent tutoring system using NLP',
      role: 'Lead Developer',
      team: 4,
      progress: 75
    },
    {
      title: 'Sustainable Campus Initiative',
      description: 'IoT solution for monitoring campus energy consumption',
      role: 'Data Analyst',
      team: 6,
      progress: 45
    }
  ];

  const completedProjects = [
    {
      title: 'Student Collaboration Platform',
      description: 'Web platform connecting students for project collaboration',
      role: 'Full-Stack Developer',
      outcome: 'Deployed to 5 universities'
    },
    {
      title: 'Research Paper Analyzer',
      description: 'ML model for analyzing academic paper trends',
      role: 'ML Engineer',
      outcome: 'Published at IEEE Conference'
    }
  ];

  const interests = [
    'Artificial Intelligence',
    'Web Development',
    'Data Science',
    'Blockchain',
    'Cybersecurity',
    'Mobile Development'
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 p-8 bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg"
        >
          <h2 className="text-3xl font-bold text-gray-900">Access Your Profile</h2>
          <p className="text-gray-600">Please login to view and manage your profile.</p>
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg p-8 mb-8 border border-white/20"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="w-32 h-32 bg-gradient-to-r from-indigo-600 to-pink-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
                {profileData.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
            </motion.div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold text-gray-900">{profileData.name}</h1>
                <p className="text-xl text-indigo-600 font-semibold">{profileData.major} • {profileData.year}</p>
                <p className="text-lg text-gray-600">{profileData.university}</p>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Mail className="h-4 w-4" />
                  <span>{profileData.email}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{profileData.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {profileData.joinDate}</span>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed max-w-2xl">
                {profileData.bio}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditModalOpen(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                <Edit className="h-4 w-4" />
                <span>Edit Profile</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Skills & Interests */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Skills */}
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Award className="h-6 w-6 text-indigo-600" />
                <span>Skills</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map((skill, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-pink-100 text-indigo-700 rounded-full text-sm font-medium border border-indigo-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Interests</h3>
              <div className="space-y-2">
                {interests.map((interest, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-2 p-2 hover:bg-white/40 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-indigo-600 to-pink-600 rounded-full"></div>
                    <span className="text-gray-700">{interest}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Current Projects */}
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <BookOpen className="h-6 w-6 text-indigo-600" />
                <span>Current Projects</span>
              </h3>
              <div className="space-y-4">
                {currentProjects.map((project, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 border border-gray-200 rounded-2xl hover:shadow-lg transition-all bg-white/40"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{project.title}</h4>
                      <span className="text-sm text-indigo-600 font-medium">{project.role}</span>
                    </div>
                    <p className="text-gray-600 mb-3">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{project.team} members</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${project.progress}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="bg-gradient-to-r from-indigo-600 to-pink-600 h-2 rounded-full"
                          ></motion.div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{project.progress}%</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Completed Projects */}
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Previous Projects</h3>
              <div className="space-y-4">
                {completedProjects.map((project, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 border border-gray-200 rounded-2xl hover:shadow-lg transition-all bg-white/40"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{project.title}</h4>
                      <span className="text-sm text-green-600 font-medium">Completed</span>
                    </div>
                    <p className="text-gray-600 mb-2">{project.description}</p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-indigo-600 font-medium">{project.role}</span>
                      <span className="text-gray-500">{project.outcome}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && setIsEditModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full max-w-2xl bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Edit Profile</h2>
                  <button
                    onClick={() => setIsEditModalOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              
              <form className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">University</label>
                    <input
                      type="text"
                      value={profileData.university}
                      onChange={(e) => setProfileData({...profileData, university: e.target.value})}
                      className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                  <textarea
                    rows={4}
                    value={profileData.bio}
                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div className="flex space-x-4 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg"
                  >
                    Save Changes
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfilePage;