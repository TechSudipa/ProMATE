import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mail, ExternalLink, BookOpen, Award, Users } from 'lucide-react';

interface ProfessorsPageProps {
  isLoggedIn: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
}

const ProfessorsPage: React.FC<ProfessorsPageProps> = ({ isLoggedIn, setIsAuthModalOpen }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');

  const domains = ['All', 'Computer Science', 'Data Science', 'Machine Learning', 'Cybersecurity', 'Robotics', 'Bioengineering', 'Physics'];

  const professors = [
    {
      id: 1,
      name: 'Dr. Sarah Martinez',
      title: 'Professor of Computer Science',
      university: 'Stanford University',
      department: 'Computer Science',
      researchAreas: ['Machine Learning', 'Natural Language Processing', 'Computer Vision'],
      bio: 'Leading researcher in AI applications for healthcare and education. Currently working on multimodal learning systems.',
      publications: 85,
      hIndex: 42,
      email: 's.martinez@stanford.edu',
      website: 'https://stanford.edu/~smartinez',
      currentProjects: [
        'AI-Driven Medical Diagnosis',
        'Conversational AI for Education',
        'Bias Detection in ML Models'
      ],
      lookingFor: 'Graduate students interested in AI ethics and healthcare applications',
      office: 'Gates Building, Room 392',
      officeHours: 'Tuesdays & Thursdays, 2-4 PM'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      title: 'Associate Professor of Data Science',
      university: 'MIT',
      department: 'EECS',
      researchAreas: ['Big Data Analytics', 'Distributed Systems', 'Cloud Computing'],
      bio: 'Expert in scalable data processing systems and cloud infrastructure. Focus on real-time analytics and distributed computing.',
      publications: 67,
      hIndex: 38,
      email: 'm.chen@mit.edu',
      website: 'https://mit.edu/~mchen',
      currentProjects: [
        'Real-time Stream Processing',
        'Edge Computing Framework',
        'Data Privacy in Cloud Systems'
      ],
      lookingFor: 'Undergraduate and graduate students for distributed systems research',
      office: 'Stata Center, Room 32-G576',
      officeHours: 'Mondays & Wednesdays, 3-5 PM'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      title: 'Assistant Professor of Cybersecurity',
      university: 'UC Berkeley',
      department: 'EECS',
      researchAreas: ['Network Security', 'Cryptography', 'Blockchain Technology'],
      bio: 'Specializes in blockchain security and cryptographic protocols. Active in developing secure decentralized systems.',
      publications: 43,
      hIndex: 28,
      email: 'e.rodriguez@berkeley.edu',
      website: 'https://berkeley.edu/~erodriguez',
      currentProjects: [
        'Blockchain Consensus Mechanisms',
        'Zero-Knowledge Proof Systems',
        'Secure Multi-Party Computation'
      ],
      lookingFor: 'Students passionate about cryptography and blockchain technology',
      office: 'Soda Hall, Room 731',
      officeHours: 'Fridays, 1-3 PM'
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      title: 'Professor of Robotics',
      university: 'Carnegie Mellon',
      department: 'Robotics Institute',
      researchAreas: ['Autonomous Systems', 'Computer Vision', 'Human-Robot Interaction'],
      bio: 'Pioneer in autonomous robotics and human-robot collaboration. Leading multiple projects in industrial automation.',
      publications: 120,
      hIndex: 55,
      email: 'j.wilson@cmu.edu',
      website: 'https://cmu.edu/~jwilson',
      currentProjects: [
        'Autonomous Manufacturing Systems',
        'Social Robotics',
        'Robot Learning from Demonstration'
      ],
      lookingFor: 'PhD students for autonomous systems and HRI research',
      office: 'Newell Simon Hall, Room 3517',
      officeHours: 'By appointment'
    },
    {
      id: 5,
      name: 'Dr. Lisa Wang',
      title: 'Associate Professor of Bioengineering',
      university: 'Harvard University',
      department: 'Bioengineering',
      researchAreas: ['Biomedical Imaging', 'Medical Devices', 'Computational Biology'],
      bio: 'Develops innovative medical imaging technologies and computational methods for biological systems analysis.',
      publications: 78,
      hIndex: 41,
      email: 'l.wang@harvard.edu',
      website: 'https://harvard.edu/~lwang',
      currentProjects: [
        'Advanced MRI Techniques',
        'Wearable Health Monitors',
        'Protein Structure Prediction'
      ],
      lookingFor: 'Students interested in medical technology and computational biology',
      office: 'Maxwell Dworkin, Room G115',
      officeHours: 'Tuesdays & Thursdays, 10 AM-12 PM'
    },
    {
      id: 6,
      name: 'Dr. Robert Anderson',
      title: 'Professor of Physics',
      university: 'Caltech',
      department: 'Physics',
      researchAreas: ['Quantum Computing', 'Condensed Matter Physics', 'Quantum Information'],
      bio: 'Leading researcher in quantum computing hardware and quantum information theory. Developing next-generation quantum processors.',
      publications: 95,
      hIndex: 48,
      email: 'r.anderson@caltech.edu',
      website: 'https://caltech.edu/~randerson',
      currentProjects: [
        'Superconducting Quantum Processors',
        'Quantum Error Correction',
        'Quantum Algorithms'
      ],
      lookingFor: 'Graduate students for quantum computing research',
      office: 'East Bridge Laboratory, Room 114',
      officeHours: 'Wednesdays, 2-4 PM'
    }
  ];

  const filteredProfessors = professors.filter(professor => {
    const matchesSearch = professor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         professor.researchAreas.some(area => area.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         professor.bio.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = selectedDomain === 'All' || 
                         professor.researchAreas.some(area => area.includes(selectedDomain)) ||
                         professor.department.includes(selectedDomain);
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
          <Award className="h-16 w-16 mx-auto text-indigo-600" />
          <h2 className="text-3xl font-bold text-gray-900">Connect with Professors</h2>
          <p className="text-gray-600">Login to explore research opportunities and connect with leading professors in your field.</p>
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
            Research <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Mentors</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with world-class professors and join cutting-edge research projects that shape the future.
          </p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-8 border border-white/20"
        >
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, research area, or expertise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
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
        </motion.div>

        {/* Professors Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          <AnimatePresence>
            {filteredProfessors.map((professor, index) => (
              <motion.div
                key={professor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 overflow-hidden"
              >
                <div className="p-8 space-y-6">
                  {/* Header */}
                  <div className="flex items-start space-x-4">
                    <div className="w-20 h-20 bg-gradient-to-r from-indigo-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-2xl">
                      {professor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                        {professor.name}
                      </h3>
                      <p className="text-lg text-indigo-600 font-semibold">{professor.title}</p>
                      <p className="text-gray-600">{professor.university} • {professor.department}</p>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-gray-700 leading-relaxed">{professor.bio}</p>

                  {/* Research Areas */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-700">Research Areas:</h4>
                    <div className="flex flex-wrap gap-2">
                      {professor.researchAreas.map((area, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-pink-100 text-indigo-700 rounded-full text-sm font-medium border border-indigo-200"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Current Projects */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-700">Current Projects:</h4>
                    <div className="space-y-1">
                      {professor.currentProjects.map((project, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-indigo-600 to-pink-600 rounded-full"></div>
                          <span className="text-sm text-gray-600">{project}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-gray-100">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-indigo-600">{professor.publications}</div>
                      <div className="text-xs text-gray-500">Publications</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-pink-600">{professor.hIndex}</div>
                      <div className="text-xs text-gray-500">H-Index</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{professor.currentProjects.length}</div>
                      <div className="text-xs text-gray-500">Active Projects</div>
                    </div>
                  </div>

                  {/* Looking For */}
                  <div className="bg-gradient-to-r from-indigo-50/50 to-pink-50/50 backdrop-blur-sm rounded-2xl p-4 border border-indigo-100">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center space-x-2">
                      <Users className="h-4 w-4 text-indigo-600" />
                      <span>Currently Looking For:</span>
                    </h4>
                    <p className="text-sm text-gray-600 italic">{professor.lookingFor}</p>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>{professor.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-4 w-4" />
                      <span>{professor.office} • {professor.officeHours}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3 pt-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-sm font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                    >
                      Request Collaboration
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-3 bg-white/60 text-gray-700 text-sm font-medium rounded-xl border border-gray-200 hover:bg-white/80 transition-all flex items-center space-x-1"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Website</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results */}
        {filteredProfessors.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🔬</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No professors found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or explore different research domains</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProfessorsPage;