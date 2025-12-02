import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ASSETS from '../assets/assets';
import { useNavigate } from 'react-router-dom';

// Mock assets - replace with your actual imports

const ProjectsCom = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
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
      description: "Smart parking solution with real-time availability and booking system",
      github: "https://github.com/NivasMalligesan/ParkinWeb.git",
      live: "https://parkinweb.onrender.com/"
    },
    {
      id: 2,
      image: ASSETS.project2 ,
      name: "Apple - Replica Website Analytics",
      domain: "FRONTEND",
      level: 90,
      tech: ["React", "TailWind Css", "GSAP", "Motion"],
      description: "Apple Website Replica with modern design and responsive layout",
      github: "https://github.com/NivasMalligesan/Apple-Website.git",
      live: "https://keen-liger-097e40.netlify.app/"
    },
    {
      id: 3,
      image: ASSETS.project3,
      name: "PhishGuard - Phishing Website Detection ",
      domain: "Fullstack",
      level: 75,
      tech: ["React", "JavaScript", "Express", "Node.js"],
      description: "A Full Stack Project to Find if the URL is a Phishing URL or Not Based on Sematics",
      github: "https://github.com/NivasMalligesan/Phishguard",
      live: "https://phishguardian.netlify.app"
    }
  ];

  const handleExploreProjects = () => {
    navigate('/projects');
  };

  const openProjectModal = (project) => {
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className='px-4 md:px-15 py-5 bg-gradient-to-b from-red to-black min-h-screen'>
      <motion.div 
        className='relative z-10'
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        {/* F1 Style Header */}
        <motion.div 
          className='text-center my-16'
          variants={itemVariants}
        >
          <div className='inline-block relative'>
            <motion.h2 
              className='text-5xl font-future font-bold mb-4 text-white relative'
              initial={{ scale: 0.5 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className='bg-gradient-to-r from-white to-red-400 bg-clip-text text-transparent'>
                PROJECTS
              </span>
              {/* Animated underline */}
              <motion.div 
                className='h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent mt-2'
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
              />
            </motion.h2>
          </div>
          <div className='flex justify-center items-center space-x-4 mt-4'>
            <div className='h-px w-20 bg-gradient-to-r from-transparent to-red-600'></div>
            <motion.h3 
              className='text-lg font-mono text-red-400 tracking-widest'
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              PERFECTION | EFFICIENT | INNOVATION
            </motion.h3>
            <div className='h-px w-20 bg-gradient-to-l from-transparent to-red-600'></div>
          </div>
        </motion.div>

        {/* F1 Grid Layout */}
        <motion.div 
          id="projects-grid"
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12'
          variants={containerVariants}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              className='group relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-red-600/30 rounded-xl hover:border-red-500 transform hover:scale-105 transition-all duration-500 shadow-2xl cursor-pointer'
              style={{
                background: 'linear-gradient(135deg, rgba(17, 17, 17, 0.9) 0%, rgba(0, 0, 0, 0.95) 50%, rgba(17, 17, 17, 0.9) 100%)'
              }}
              onClick={() => openProjectModal(project)}
            >
              {/* Project Number Badge - F1 Car Number Style */}
              <motion.div 
                className='absolute -top-3 -left-3 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center border-4 border-black shadow-lg z-20'
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.3 }}
              >
                <span className='font-future font-bold text-white text-lg'>{index + 1}</span>
              </motion.div>

              {/* Project Content */}
              <div className='h-full flex flex-col'>
                {/* Image Section */}
                <div className='h-48 overflow-hidden rounded-t-xl relative'>
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                  />
                  {/* Gradient Overlay */}
                  <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500'></div>
                  
                  {/* Quick Action Buttons */}
                  <div className='absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                    <button 
                      className='bg-black/70 hover:bg-red-600 p-2 rounded-full transition-colors duration-300'
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.live, '_blank');
                      }}
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </button>
                    <button 
                      className='bg-black/70 hover:bg-gray-800 p-2 rounded-full transition-colors duration-300'
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.github, '_blank');
                      }}
                    >
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Content Section */}
                <div className='p-6 flex-1 flex flex-col'>
                  <h3 className='text-2xl font-bold text-white mb-2 font-future tracking-wide group-hover:text-red-400 transition-colors duration-300'>
                    {project.name}
                  </h3>
                  
                  <div className='flex items-center space-x-2 mb-3'>
                    <motion.div 
                      className='w-3 h-3 bg-red-500 rounded-full'
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <p className='text-red-400 font-mono text-sm tracking-widest'>{project.domain}</p>
                  </div>

                  <p className='text-gray-400 text-sm mb-4 line-clamp-2'>
                    {project.description}
                  </p>

                  {/* Tech Stack - F1 Pit Crew Style */}
                  <div className='mb-6'>
                    <div className='flex flex-wrap gap-2'>
                      {project.tech.map((tech, techIndex) => (
                        <motion.span 
                          key={techIndex}
                          className='bg-red-600/10 border border-red-600/30 text-red-400 px-3 py-1 rounded-full text-xs font-mono tracking-wide hover:bg-red-600/20 transition-colors duration-300 cursor-default'
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Satisfaction Meter - F1 Telemetry Style */}
                  <div className='mt-auto'>
                    <div className='flex justify-between items-center text-sm mb-3'>
                      <span className='text-gray-300 font-mono'>SATISFACTION METER</span>
                      <span className='text-red-400 font-bold font-mono'>{project.level}%</span>
                    </div>
                    <div className='w-full bg-gray-800 rounded-full h-3 border border-gray-700 overflow-hidden'>
                      <motion.div 
                        className='h-3 rounded-full bg-gradient-to-r from-red-500 to-red-600 relative overflow-hidden'
                        initial={{ width: 0 }}
                        whileInView={{ width: `${project.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                      >
                        <div className='absolute inset-0 bg-gradient-to-r from-transparent to-white/20 animate-pulse'></div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover Effect - F1 Speed Lines */}
              <div className='absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'>
                <div className='absolute inset-0 bg-gradient-to-r from-transparent via-red-600/5 to-transparent animate-pulse'></div>
              </div>

              {/* Corner Accents */}
              <div className='absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
              <div className='absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
              <div className='absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
              <div className='absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
            </motion.div>
          ))}
        </motion.div>

        {/* F1 Style Button */}
        <motion.div 
          className='flex justify-center'
          variants={itemVariants}
        >
          <motion.button 
            onClick={handleExploreProjects}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='group relative px-12 py-4 bg-transparent border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all duration-500 hover:text-white'
          >
            <span className='relative z-10' >EXPLORE PROJECTS</span>
            
            {/* Button Hover Effect */}
            <div className='absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left'></div>
            
            {/* Racing Speed Lines */}
            <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500'>
              <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse'></div>
            </div>
            
            {/* Corner Accents */}
            <div className='absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
            <div className='absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
            <div className='absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
            <div className='absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProjectModal}
        >
          <motion.div 
            className="bg-gradient-to-br from-gray-900 to-black border-2 border-red-600 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-3xl font-future text-white">{selectedProject.name}</h3>
                <button 
                  onClick={closeProjectModal}
                  className="text-gray-400 hover:text-red-500 transition-colors duration-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <img 
                src={selectedProject.image} 
                alt={selectedProject.name}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              
              <p className="text-gray-300 mb-4">{selectedProject.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedProject.tech.map((tech, index) => (
                  <span key={index} className="bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-sm font-mono">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <a 
                  href={selectedProject.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 px-4 rounded-lg text-center transition-colors duration-300 font-mono"
                >
                  VIEW CODE
                </a>
                <a 
                  href={selectedProject.live} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-center transition-colors duration-300 font-mono"
                >
                  LIVE DEMO
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default ProjectsCom;