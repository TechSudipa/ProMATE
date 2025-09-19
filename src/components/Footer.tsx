import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-indigo-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <div className="bg-gradient-to-r from-indigo-600 to-pink-600 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">ProMATE</span>
            </motion.div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Collaborate. Build. Research.
            </p>
            <p className="text-gray-400 text-xs">
              Connecting students and professors for innovative collaboration.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {['Home', 'Projects', 'Professors', 'About'].map((link) => (
                <motion.a
                  key={link}
                  whileHover={{ x: 5 }}
                  href="#"
                  className="block text-gray-300 hover:text-white transition-colors text-sm"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <div className="space-y-2">
              {['Help Center', 'Contact', 'Privacy Policy', 'Terms'].map((link) => (
                <motion.a
                  key={link}
                  whileHover={{ x: 5 }}
                  href="#"
                  className="block text-gray-300 hover:text-white transition-colors text-sm"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              {[
                { icon: Github, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Mail, href: '#' }
              ].map(({ icon: Icon, href }, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href={href}
                  className="p-2 bg-gray-800 rounded-lg hover:bg-gradient-to-r hover:from-indigo-600 hover:to-pink-600 transition-all duration-200"
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="border-t border-gray-700 mt-8 pt-8 text-center"
        >
          <p className="text-gray-400 text-sm">
            © 2025 ProMATE. All rights reserved. Built with ❤️ for collaboration.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;