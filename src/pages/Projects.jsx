import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ASSETS from '../assets/assets';

// Mock assets - replace with your actual imports


const Projects = () => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
  };
  

  const projects = [
    {
      id: 1,
      image: ASSETS.project1,
      name: "ParkIn - Parking Booking App",
      domain: "FULL STACK",
      level: 92,
      tech: ["React", "Express", "MongoDB", "Node.js"],
      description: "Smart parking solution with real-time availability and booking system using WebSockets for live updates",
      github: "https://github.com/NivasMalligesan/ParkinWeb.git",
      live: "https://parkinweb.onrender.com",
      category: "fullstack",
      featured: true
    },
    {
      id: 2,
      image: ASSETS.project6,
      name: "Portfolio - Old Version",
      domain: "FRONTEND",
      level: 90,
      tech: ["React", "TailWind Css", "GSAP", "Motion"],
      description: "Old version of my portfolio showcasing previous projects and designs",
      github: "https://github.com/NivasMalligesan/Apple-Website.git",
      live: "https://old-portfolio-nivas.netlify.app/",
      category: "frontend",
      featured: true
    },
    {
      id: 3,
      image: ASSETS.project2,
      name: "Apple - Replica Website Analytics",
      domain: "FRONTEND",
      level: 90,
      tech: ["React", "TailWind Css", "GSAP", "Motion"],
      description: "Apple Website Replica with modern design and responsive layout",
      github: "https://github.com/NivasMalligesan/Apple-Website.git",
      live: "https://velocity-analytics.com",
      category: "frontend",
      featured: true
    },
    {
      id: 4,
      image: ASSETS.project3,
      name: "PhishGuard - Phishing Website Detection ",
      domain: "Fullstack",
      level: 75,
      tech: ["React", "JavaScript", "Express", "Node.js"],
      description: "A Full Stack Project to Find if the URL is a Phishing URL or Not Based on Sematics",
      github: "https://github.com/NivasMalligesan/Phishguard",
      category: "fullstack", 
      live: "https://phishguardian.netlify.app"
    },
    {
      id: 5,
      image: ASSETS.project4,
      name: "QR Code Generator ",
      domain: "FRONTEND",
      level: 85,
      tech: ["React", "JavaScript", "CSS", "HTML"],
      description: "QR generator platform that creates customizable QR codes instantly.",
      github: "https://github.com/NivasMalligesan/QR-Generator",
      category: "frontend", 
      live: "https://pro-qr-generator.netlify.app/"
    },
    {
      id: 6,
      image: ASSETS.project5,
      name: "Rock Paper Scissors Game ",
      domain: "FRONTEND",
      level: 85,
      tech: ["React", "JavaScript", "CSS", "HTML"],
      description: "Rock Paper Scissors game with interactive UI and score tracking.",
      github: "https://github.com/NivasMalligesan/Rock-Paper-Scissor",
      category: "frontend", 
      live: "https://its-rock-paper-scissor-game.netlify.app/"
    }
    
  ];


  const openProjectModal = (project) => {
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <motion.div
            className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-red-400 font-mono tracking-widest"
          >
            LOADING PROJECTS
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 py-20 px-4">
      {/* Enhanced Header Section */}
      <div className='flex justify-start md:px-26'>

            <motion.div
                className="mt-20 text-start mb-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="relative inline-block">
                    <div className="absolute -inset-4 bg-red-600/20 blur-xl rounded-full"></div>
                    <h1 className="text-6xl md:text-8xl font-future font-bold text-white relative">
                        <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
                            PROJECT
                        </span>
                    </h1>
                </motion.div>
                <motion.p 
                    variants={itemVariants}
                    className="text-xl text-gray-300 mt-6 font-mono max-w-2xl mx-auto"
                >
                     INNOVATION | PRECISION | PERFORMANCE
                </motion.p>
            </motion.div>
            </div>



      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto"
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            whileHover={{ 
              y: -15,
              scale: 1.02,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            whileTap={{ scale: 0.98 }}
            className="group relative bg-gradient-to-br from-gray-900/90 via-black to-gray-900/90 border-2 border-red-600/30 rounded-2xl overflow-hidden cursor-pointer transform-gpu"
            onClick={() => openProjectModal(project)}
          >
            {/* Featured Badge */}
            {project.featured && (
              <motion.div 
                className="absolute top-4 left-4 z-20 bg-gradient-to-r from-red-600 to-red-500 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-white"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                FEATURED
              </motion.div>
            )}

            {/* Project Number - F1 Style */}
            <motion.div 
              className="absolute -top-4 -left-4 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center border-4 border-black shadow-2xl z-20"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.4 }}
            >
              <span className="font-future font-bold text-white text-xl">{index + 1}</span>
            </motion.div>

            {/* Image Section */}
            <div className="h-56 overflow-hidden relative">
              <motion.img 
                src={project.image} 
                alt={project.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              {/* Quick Actions */}
              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <motion.button 
                  className="bg-black/80 hover:bg-red-600 p-2 rounded-lg transition-colors duration-300 border border-red-600/30"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(project.live, '_blank');
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </motion.button>
                <motion.button 
                  className="bg-black/80 hover:bg-gray-800 p-2 rounded-lg transition-colors duration-300 border border-gray-600/30"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(project.github, '_blank');
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </motion.button>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-6">
              <motion.h3 
                className="text-2xl font-future font-bold text-white mb-3 group-hover:text-red-400 transition-colors duration-300"
                whileHover={{ x: 5 }}
              >
                {project.name}
              </motion.h3>
              
              <div className="flex items-center space-x-2 mb-4">
                <motion.div 
                  className="w-2 h-2 bg-red-500 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                />
                <span className="text-red-400 font-mono text-sm tracking-widest">{project.domain}</span>
              </div>

              <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <motion.span 
                      key={techIndex}
                      className="bg-red-600/10 border border-red-600/30 text-red-400 px-3 py-1 rounded-full text-xs font-mono tracking-wide"
                      whileHover={{ scale: 1.05, backgroundColor: "rgba(220, 38, 38, 0.2)" }}
                      transition={{ duration: 0.2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Progress Meter */}
              <div className="mt-auto">
                <div className="flex justify-between items-center text-sm mb-3">
                  <span className="text-gray-300 font-mono">PERFORMANCE METER</span>
                  <span className="text-red-400 font-bold font-mono">{project.level}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2 border border-gray-700 overflow-hidden">
                  <motion.div 
                    className="h-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 relative overflow-hidden"
                    initial={{ width: 0 }}
                    animate={{ width: `${project.level}%` }}
                    transition={{ duration: 1.5, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 animate-pulse"></div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Hover Effects */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/5 to-transparent animate-pulse"></div>
            </div>
   </motion.div>
        ))}
      </motion.div>

      {/* Call to Action */}
      <motion.div 
        className="flex justify-center mt-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <motion.button 
          onClick={() => navigate('/contact')}
          className="group relative px-12 py-4 bg-transparent border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all duration-500 hover:text-white"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">START A PROJECT WITH ME</span>
          <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
        </motion.button>
      </motion.div>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProjectModal}
        >
          <motion.div 
            className="bg-gradient-to-br from-gray-900 to-black border-2 border-red-600 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto modal-scroll"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-4xl font-future text-white">{selectedProject.name}</h3>
                <motion.button 
                  onClick={closeProjectModal}
                  className="text-gray-400 hover:text-red-500 transition-colors duration-300 p-2"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>
              
              <img 
                src={selectedProject.image} 
                alt={selectedProject.name}
                className="w-full h-80 object-cover rounded-xl mb-6 border border-red-600/30"
              />
              
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                {selectedProject.description}
              </p>
              
              <div className="flex flex-wrap gap-3 mb-6">
                {selectedProject.tech.map((tech, index) => (
                  <motion.span 
                    key={index} 
                    className="bg-red-600/20 text-red-400 px-4 py-2 rounded-full text-sm font-mono border border-red-600/30"
                    whileHover={{ scale: 1.05 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <motion.a 
                  href={selectedProject.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-lg text-center transition-colors duration-300 font-mono border border-gray-600/30 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  VIEW CODE
                </motion.a>
                <motion.a 
                  href={selectedProject.live} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-lg text-center transition-colors duration-300 font-mono border border-red-600/30 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  LIVE DEMO
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Projects;