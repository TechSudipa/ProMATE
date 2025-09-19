import React from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, GraduationCap, ArrowRight, Zap, Target, Sparkles } from 'lucide-react';

interface HomePageProps {
  setCurrentPage: (page: any) => void;
  isLoggedIn: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setCurrentPage, isLoggedIn, setIsAuthModalOpen }) => {
  const features = [
    {
      icon: Users,
      title: 'Find Collaborators',
      description: 'Connect with talented students across different domains for exciting project collaborations.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: BookOpen,
      title: 'Explore Projects',
      description: 'Discover innovative project ideas and contribute your skills to make them reality.',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: GraduationCap,
      title: 'Research Opportunities',
      description: 'Connect with professors and join cutting-edge research projects in your field.',
      color: 'from-pink-500 to-rose-500'
    }
  ];

  const stats = [
    { number: '2.5K+', label: 'Active Students' },
    { number: '500+', label: 'Projects Completed' },
    { number: '200+', label: 'Professors' },
    { number: '150+', label: 'Universities' }
  ];

  const animatedText = "Collaborate • Innovate • Research";

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-pink-50 to-cyan-100 opacity-60"
          />
          {/* Floating Shapes */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-20, 20, -20],
                x: [-10, 10, -10],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: i * 0.5,
              }}
              className={`absolute w-20 h-20 rounded-full bg-gradient-to-r from-indigo-300/30 to-pink-300/30 blur-xl`}
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 2) * 40}%`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
                Find Your Perfect
                <br />
                <span className="relative">
                  Project Mate
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-2 -right-2"
                  >
                    <Sparkles className="h-8 w-8 text-pink-500" />
                  </motion.div>
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Connect with brilliant minds, collaborate on innovative projects, and advance research with the academic community.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => isLoggedIn ? setCurrentPage('projects') : setIsAuthModalOpen(true)}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-indigo-500/25 transition-all duration-200 flex items-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage('professors')}
                className="px-8 py-4 bg-white/80 backdrop-blur-sm text-indigo-600 text-lg font-semibold rounded-2xl border-2 border-indigo-200 hover:border-indigo-400 transition-all duration-200"
              >
                Explore Research
              </motion.button>
            </motion.div>

            {/* Animated Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="pt-12"
            >
              <p className="text-3xl md:text-4xl font-light text-gray-500">
                {animatedText.split('').map((char, index) => (
                  <motion.span
                    key={index}
                    animate={{
                      color: ['#6366f1', '#ec4899', '#06b6d4', '#6366f1'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.1,
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent"
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-600 text-lg font-medium mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Everything you need to
              <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent"> collaborate</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              ProMATE provides all the tools and connections you need to turn your ideas into reality.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative p-8 bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} mb-6`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {feature.description}
                </p>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center mt-6 text-indigo-600 font-semibold cursor-pointer"
                >
                  <span>Learn more</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to start collaborating?
            </h2>
            <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
              Join thousands of students and professors who are already building the future together.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => isLoggedIn ? setCurrentPage('projects') : setIsAuthModalOpen(true)}
              className="px-10 py-4 bg-white text-indigo-600 text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-white/25 transition-all duration-200 flex items-center space-x-2 mx-auto"
            >
              <Zap className="h-5 w-5" />
              <span>Start Your Journey</span>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;