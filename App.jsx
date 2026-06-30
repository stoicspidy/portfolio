import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
    }
  }, [darkMode]);

  return (
    <>
      {/* Toast notifications */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* Loading Screen */}
      <AnimatePresence>
        {loading && (
          <LoadingScreen onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main App */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen noise"
            style={{ background: darkMode ? '#030712' : '#f0f4ff' }}
          >
            {/* Ambient background glow orbs */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
              <motion.div
                animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
                className="glow-orb"
                style={{
                  width: 600,
                  height: 600,
                  top: '10%',
                  left: '-10%',
                  background: 'radial-gradient(circle, rgba(0,245,255,1) 0%, transparent 70%)',
                }}
              />
              <motion.div
                animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
                transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
                className="glow-orb"
                style={{
                  width: 500,
                  height: 500,
                  bottom: '20%',
                  right: '-5%',
                  background: 'radial-gradient(circle, rgba(168,85,247,1) 0%, transparent 70%)',
                }}
              />
              <motion.div
                animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
                className="glow-orb"
                style={{
                  width: 400,
                  height: 400,
                  top: '50%',
                  left: '40%',
                  background: 'radial-gradient(circle, rgba(236,72,153,1) 0%, transparent 70%)',
                }}
              />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
              <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Achievements />
                <Contact />
              </main>
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default App;
