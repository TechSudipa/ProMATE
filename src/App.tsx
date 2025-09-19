import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import ProjectsPage from './pages/ProjectsPage';
import RequestsPage from './pages/RequestsPage';
import ProfessorsPage from './pages/ProfessorsPage';
import AuthModal from './components/AuthModal';

export type Page = 'home' | 'profile' | 'projects' | 'requests' | 'professors';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData: any) => {
    setUser(userData);
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCurrentPage('home');
  };

  const renderPage = () => {
    const pageProps = {
      setCurrentPage,
      isLoggedIn,
      user,
      setIsAuthModalOpen
    };

    switch (currentPage) {
      case 'home':
        return <HomePage {...pageProps} />;
      case 'profile':
        return <ProfilePage {...pageProps} />;
      case 'projects':
        return <ProjectsPage {...pageProps} />;
      case 'requests':
        return <RequestsPage {...pageProps} />;
      case 'professors':
        return <ProfessorsPage {...pageProps} />;
      default:
        return <HomePage {...pageProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navbar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isLoggedIn={isLoggedIn}
        onLogin={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        user={user}
      />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen pt-20"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      <Footer />

      <AnimatePresence>
        {isAuthModalOpen && (
          <AuthModal
            onClose={() => setIsAuthModalOpen(false)}
            onLogin={handleLogin}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;