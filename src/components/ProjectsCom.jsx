import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ASSETS from '../assets/assets';
import { useNavigate } from 'react-router-dom';

// ✅ FIX: Clean variant set — no mixing with manual animate/initial on same element
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const ProjectsCom = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();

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
      live: "https://parkinweb.onrender.com/",
    },
    {
      id: 2,
      image: ASSETS.project2,
      name: "Apple - Replica Website",
      domain: "FRONTEND",
      level: 90,
      tech: ["React", "Tailwind CSS", "GSAP", "Motion"],
      description: "Apple Website Replica with modern design and responsive layout",
      github: "https://github.com/NivasMalligesan/Apple-Website.git",
      live: "https://keen-liger-097e40.netlify.app/",
    },
    {
      id: 3,
      image: ASSETS.project3,
      name: "PhishGuard - Phishing Detection",
      domain: "FULLSTACK",
      level: 75,
      tech: ["React", "JavaScript", "Express", "Node.js"],
      description: "A Full Stack Project to detect if a URL is a Phishing URL based on semantics",
      github: "https://github.com/NivasMalligesan/Phishguard",
      live: "https://phishguardian.netlify.app",
    },
  ];

  return (
    // ✅ FIX: No fake isLoading state with setTimeout — render immediately
    <div className="px-4 md:px-15 py-5 bg-gradient-to-b from-black to-black min-h-screen">
      <motion.div
        className="relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        {/* Header */}
        <motion.div className="text-center my-16" variants={itemVariants}>
          <div className="inline-block relative">
            <motion.h2
              className="text-5xl font-future font-bold mb-4 text-white relative"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="bg-gradient-to-r from-white to-red-400 bg-clip-text text-transparent">
                PROJECTS
              </span>
              <motion.div
                className="h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent mt-2"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
              />
            </motion.h2>
          </div>
          <div className="flex justify-center items-center space-x-4 mt-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-red-600" />
            <h3 className="text-lg font-mono text-red-400 tracking-widest">
              PERFECTION | EFFICIENT | INNOVATION
            </h3>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-red-600" />
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              // ✅ FIX: whileHover only — no conflicting whileInView="visible" here
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-red-600/30 rounded-xl hover:border-red-500 transition-colors duration-300 shadow-2xl cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Number Badge */}
              <motion.div
                className="absolute -top-3 -left-3 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center border-4 border-black shadow-lg z-20"
                whileHover={{ scale: 1.15, rotate: 360 }}
                transition={{ duration: 0.4 }}
              >
                <span className="font-future font-bold text-white text-lg">{index + 1}</span>
              </motion.div>

              {/* Image */}
              <div className="h-48 overflow-hidden rounded-t-xl relative">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />

                {/* Quick Actions */}
                <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    className="bg-black/70 hover:bg-red-600 p-2 rounded-full transition-colors duration-200"
                    onClick={(e) => { e.stopPropagation(); window.open(project.live, '_blank'); }}
                  >
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </button>
                  <button
                    className="bg-black/70 hover:bg-gray-800 p-2 rounded-full transition-colors duration-200"
                    onClick={(e) => { e.stopPropagation(); window.open(project.github, '_blank'); }}
                  >
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-2 font-future tracking-wide group-hover:text-red-400 transition-colors duration-300">
                  {project.name}
                </h3>
                <div className="flex items-center space-x-2 mb-3">
                  {/* ✅ FIX: Removed Infinity pulse animation from static indicator dot */}
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <p className="text-red-400 font-mono text-sm tracking-widest">{project.domain}</p>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-red-600/10 border border-red-600/30 text-red-400 px-3 py-1 rounded-full text-xs font-mono tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between items-center text-sm mb-2">
                    <span className="text-gray-300 font-mono">SATISFACTION METER</span>
                    <span className="text-red-400 font-bold font-mono">{project.level}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 border border-gray-700 overflow-hidden">
                    <motion.div
                      className="h-2 rounded-full bg-gradient-to-r from-red-500 to-red-600"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${project.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>

              {/* Corner accents on hover */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-red-600" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-red-600" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-red-600" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-red-600" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div className="flex justify-center" variants={itemVariants}>
          <motion.button
            onClick={() => navigate('/projects')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-12 py-4 bg-transparent border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest uppercase rounded-full overflow-hidden transition-colors duration-300 hover:text-white"
          >
            <span className="relative z-10">EXPLORE PROJECTS</span>
            <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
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
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            className="bg-gradient-to-br from-gray-900 to-black border-2 border-red-600 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto modal-scroll"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-3xl font-future text-white">{selectedProject.name}</h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-red-500 transition-colors duration-200 p-1"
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
                {selectedProject.tech.map((tech, i) => (
                  <span key={i} className="bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-sm font-mono">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex space-x-4">
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer"
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 px-4 rounded-lg text-center transition-colors duration-200 font-mono">
                  VIEW CODE
                </a>
                <a href={selectedProject.live} target="_blank" rel="noopener noreferrer"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-center transition-colors duration-200 font-mono">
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