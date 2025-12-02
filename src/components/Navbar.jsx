import React, { useState } from 'react'
import ASSETS from '../assets/assets'
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false); // Close mobile menu after navigation
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Tech Stack', path: '/techstack' },
    { label: 'Certificates', path: '/certificates' },
    { label: 'Contact', path: '/contact' }
  ];

  // Animation variants
  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const mobileItemVariants = {
    closed: { x: -50, opacity: 0 },
    open: { x: 0, opacity: 1 }
  };

  return (
    <>
      <motion.div
       className='w-full flex p-5 justify-between bg-black/80 text-white items-center fixed z-50 top-0 backdrop-blur-md border-b border-red-600/30'
      >
        {/* Logo Section */}
        <motion.div 
          className='flex items-center gap-2 cursor-pointer' 
          onClick={() => handleNavigation('/')}
        >
          <img src={ASSETS.F1logo} alt="F1 Logo" className='w-12 h-10' />
          <div>
            <h1 className='text-2xl font-semibold font-future'>Nivas Malligesan</h1> 
          </div>
        </motion.div>  

        {/* Desktop Navigation Menu */}
        <div className='hidden sm:flex gap-8'>
          {menuItems.map((item) => (
            <motion.div
              key={item.path}
              className='relative'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                onClick={() => handleNavigation(item.path)}
                className='cursor-pointer transition-all duration-300 font-mono tracking-wide px-3 py-2 rounded-lg text-white hover:text-red-400'
              >
                {item.label}
              </button>
            </motion.div>
          ))}
        </div> 

        {/* Desktop Recruiter Button */}
        <motion.button 
          className='border border-red-600 text-red-400 px-6 py-2 rounded-lg cursor-pointer hover:bg-red-600 hover:text-white transition-all duration-300 font-mono tracking-wide hidden sm:block'
          whileHover={{ 
            scale: 1.05,
            backgroundColor: "#dc2626",
            color: "#ffffff"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleNavigation('/contact')}
        >
          Recruit Engineer
        </motion.button>

        {/* Mobile Menu Button */}
        <motion.button 
          className='sm:hidden text-white p-2 rounded-lg border border-red-600/30 hover:bg-red-600/20 transition-all duration-300'
          onClick={toggleMobileMenu}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Hamburger icon when closed, X icon when open */}
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </motion.button>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
            className="fixed top-20 left-0 right-0 bg-black/95 backdrop-blur-md border-b border-red-600/30 z-40 overflow-hidden sm:hidden"
          >
            <div className="p-6 space-y-4">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.path}
                  variants={mobileItemVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleNavigation(item.path)}
                  className="w-full text-left p-4 text-white hover:text-red-400 font-mono tracking-wide text-lg border border-red-600/20 hover:border-red-600/50 rounded-xl bg-black/30 hover:bg-red-600/10 transition-all duration-300 flex items-center justify-between group"
                  whileHover={{ x: 10 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{item.label}</span>
                  <motion.div
                    className="w-2 h-2 bg-red-500 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.button>
              ))}
              
              {/* Mobile Recruiter Button */}
              <motion.button
                variants={mobileItemVariants}
                initial="closed"
                animate="open"
                exit="closed"
                transition={{ delay: menuItems.length * 0.1 }}
                onClick={() => handleNavigation('/contact')}
                className="w-full p-4 bg-gradient-to-r from-red-600 to-red-500 text-white font-mono tracking-wide text-lg rounded-xl border border-red-600/50 hover:from-red-700 hover:to-red-600 transition-all duration-300 mt-4"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Recruit Engineer
              </motion.button>

              {/* Contact Info in Mobile Menu */}
              <motion.div
                variants={mobileItemVariants}
                initial="closed"
                animate="open"
                exit="closed"
                transition={{ delay: (menuItems.length + 1) * 0.1 }}
                className="p-4 border border-gray-600/30 rounded-xl bg-black/20 mt-4"
              >
                <p className="text-gray-400 text-sm font-mono text-center">
                  Let's build something amazing together
                </p>
                <div className="flex justify-center space-x-4 mt-3">
                  <motion.a 
                    href="mailto:nivasmalligesan@gmail.com"
                    className="text-red-400 hover:text-red-300 transition-colors duration-300"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </motion.a>
                  <motion.a 
                    href="https://linkedin.com/in/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-400 hover:text-red-300 transition-colors duration-300"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </motion.a>
                  <motion.a 
                    href="https://github.com/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-400 hover:text-red-300 transition-colors duration-300"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop overlay for mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-30 sm:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar