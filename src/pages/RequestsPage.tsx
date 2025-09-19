import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Clock, User, Mail, ArrowRight } from 'lucide-react';

interface RequestsPageProps {
  isLoggedIn: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
}

const RequestsPage: React.FC<RequestsPageProps> = ({ isLoggedIn, setIsAuthModalOpen }) => {
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');
  const [requests, setRequests] = useState({
    received: [
      {
        id: 1,
        user: {
          name: 'Emma Wilson',
          email: 'emma.wilson@stanford.edu',
          university: 'Stanford University',
          major: 'Computer Science',
          year: 'Junior'
        },
        project: 'AI-Powered Learning Assistant',
        message: "Hi! I'm really interested in joining your AI project. I have experience with Python and TensorFlow, and I'm passionate about educational technology.",
        skills: ['Python', 'TensorFlow', 'React', 'Machine Learning'],
        appliedDate: '2 days ago',
        status: 'pending'
      },
      {
        id: 2,
        user: {
          name: 'James Martinez',
          email: 'james.m@mit.edu',
          university: 'MIT',
          major: 'Data Science',
          year: 'Senior'
        },
        project: 'AI-Powered Learning Assistant',
        message: 'I would love to contribute to this project. I have worked on similar ML projects and have strong Python skills.',
        skills: ['Python', 'PyTorch', 'Data Analysis', 'Statistics'],
        appliedDate: '4 days ago',
        status: 'pending'
      },
      {
        id: 3,
        user: {
          name: 'Sofia Chen',
          email: 'sofia.chen@berkeley.edu',
          university: 'UC Berkeley',
          major: 'Computer Science',
          year: 'Graduate Student'
        },
        project: 'Sustainable Campus Tracker',
        message: 'Your IoT project aligns perfectly with my research interests. I have experience with Arduino and sensor networks.',
        skills: ['Arduino', 'IoT', 'Python', 'AWS'],
        appliedDate: '1 week ago',
        status: 'pending'
      }
    ],
    sent: [
      {
        id: 4,
        project: 'Decentralized Student Marketplace',
        author: 'Emily Davis',
        university: 'UC Berkeley',
        message: "I'm interested in contributing to your blockchain project. I have experience with Solidity and Web3 development.",
        sentDate: '3 days ago',
        status: 'pending'
      },
      {
        id: 5,
        project: 'Mental Health Support Chatbot',
        author: 'David Kim',
        university: 'Harvard',
        message: 'I would love to help build this important mental health tool. I have experience with NLP and mobile development.',
        sentDate: '1 week ago',
        status: 'accepted'
      },
      {
        id: 6,
        project: 'Campus Food Waste Tracker',
        author: 'Lisa Zhang',
        university: 'Yale',
        message: 'This sustainability project is exactly what I want to work on. I have experience with mobile app development.',
        sentDate: '2 weeks ago',
        status: 'declined'
      }
    ]
  });

  const handleRequestAction = (requestId: number, action: 'accept' | 'decline') => {
    setRequests(prev => ({
      ...prev,
      received: prev.received.map(req => 
        req.id === requestId ? { ...req, status: action === 'accept' ? 'accepted' : 'declined' } : req
      )
    }));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 p-8 bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg max-w-md"
        >
          <Clock className="h-16 w-16 mx-auto text-indigo-600" />
          <h2 className="text-3xl font-bold text-gray-900">Manage Requests</h2>
          <p className="text-gray-600">Login to view and manage your project collaboration requests.</p>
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Collaboration <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Requests</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Manage your project collaboration requests and connect with talented collaborators.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg p-2 mb-8 border border-white/20 inline-flex"
        >
          <button
            onClick={() => setActiveTab('received')}
            className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === 'received'
                ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Requests Received ({requests.received.length})
          </button>
          <button
            onClick={() => setActiveTab('sent')}
            className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === 'sent'
                ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Requests Sent ({requests.sent.length})
          </button>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {activeTab === 'received' ? (
              // Received Requests
              <>
                {requests.received.map((request, index) => (
                  <motion.div
                    key={request.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg border border-white/20 overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                        {/* User Info */}
                        <div className="lg:w-1/3 space-y-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-pink-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                              {request.user.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900">{request.user.name}</h3>
                              <p className="text-indigo-600 font-medium">{request.user.major} • {request.user.year}</p>
                              <p className="text-gray-600 text-sm">{request.user.university}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Mail className="h-4 w-4" />
                              <span>{request.user.email}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                              <Clock className="h-4 w-4" />
                              <span>Applied {request.appliedDate}</span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-gray-700">Skills:</h4>
                            <div className="flex flex-wrap gap-1">
                              {request.skills.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-1 bg-gradient-to-r from-indigo-100 to-pink-100 text-indigo-700 rounded-lg text-xs font-medium"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Request Details */}
                        <div className="lg:w-2/3 space-y-4">
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">
                              Project: {request.project}
                            </h4>
                            <div className="bg-gray-50/60 backdrop-blur-sm rounded-2xl p-4 border border-gray-100">
                              <p className="text-gray-700 leading-relaxed italic">
                                "{request.message}"
                              </p>
                            </div>
                          </div>

                          {/* Actions */}
                          {request.status === 'pending' ? (
                            <div className="flex space-x-4">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleRequestAction(request.id, 'accept')}
                                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                              >
                                <Check className="h-4 w-4" />
                                <span>Accept</span>
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleRequestAction(request.id, 'decline')}
                                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                              >
                                <X className="h-4 w-4" />
                                <span>Decline</span>
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center space-x-2 px-6 py-3 bg-white/60 text-gray-700 font-medium rounded-xl border border-gray-200 hover:bg-white/80 transition-all"
                              >
                                <User className="h-4 w-4" />
                                <span>View Profile</span>
                              </motion.button>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-3">
                              <span className={`px-4 py-2 rounded-xl font-semibold ${
                                request.status === 'accepted' 
                                  ? 'bg-green-100 text-green-700 border border-green-200'
                                  : 'bg-red-100 text-red-700 border border-red-200'
                              }`}>
                                {request.status === 'accepted' ? 'Accepted' : 'Declined'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </>
            ) : (
              // Sent Requests
              <>
                {requests.sent.map((request, index) => (
                  <motion.div
                    key={request.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg border border-white/20 p-6"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="space-y-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{request.project}</h3>
                          <p className="text-indigo-600 font-medium">by {request.author} • {request.university}</p>
                        </div>
                        
                        <div className="bg-gray-50/60 backdrop-blur-sm rounded-2xl p-4 border border-gray-100">
                          <p className="text-gray-700 italic">"{request.message}"</p>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>Sent {request.sentDate}</span>
                          </div>
                        </div>
                      </div>

                      <div className="lg:w-48 flex flex-col items-end space-y-3">
                        <span className={`px-4 py-2 rounded-xl font-semibold text-center ${
                          request.status === 'pending' 
                            ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                            : request.status === 'accepted'
                            ? 'bg-green-100 text-green-700 border border-green-200'
                            : 'bg-red-100 text-red-700 border border-red-200'
                        }`}>
                          {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </span>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center space-x-2 px-4 py-2 bg-white/60 text-gray-700 font-medium rounded-xl border border-gray-200 hover:bg-white/80 transition-all"
                        >
                          <span>View Project</span>
                          <ArrowRight className="h-3 w-3" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {((activeTab === 'received' && requests.received.length === 0) || 
          (activeTab === 'sent' && requests.sent.length === 0)) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No {activeTab} requests
            </h3>
            <p className="text-gray-600 mb-6">
              {activeTab === 'received' 
                ? 'When people request to join your projects, they\'ll appear here.'
                : 'Your project requests will appear here once you start applying to projects.'
              }
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default RequestsPage;