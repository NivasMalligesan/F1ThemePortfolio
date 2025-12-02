import React, { useState } from 'react';
import ASSETS from '../assets/assets';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Certificates = () => {
  const navigate = useNavigate();
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certificates = [
   {
  id: 1,
  image: ASSETS.CERT5,
  name: "Generative AI in Software Development",
  domain: "AI-Powered Software Developement - Amazon",
  mark: 95,
  tech: ["ChatGPT", "IntelIj", "Automation in SDLC"],
  description: "Experienced in using Generative AI to automate repetitive development tasks, implement AI tools in program creation, debugging, and UI design, and evaluate their benefits and limitations for modern software workflows.",
  issuer: "Amazon",
  date: "2025",
  duration: "28 Hours",
  skills: ["AI Automation", "Debugging", "COde Generation"]
},
    {
      id: 2,
      image: ASSETS.CERT4,
      name: "Introduction To Software Developement",
      domain: "Amazon Junior Software Developer - Amazon",
      mark: 98,
      tech: ["Java", "OOPs", "Software Development Life Cycle", "Programming Principles."],
      description: "Skilled in using IDEs to accelerate development, knowledgeable in SDLC phases, and experienced in building and running Java programs with strong fundamentals in syntax, control flow, and OOP concepts.",
      issuer: "Amazon",
      date: "2025",
      duration: "28 Hours",
      skills: ["Java","OOPs","SDLC", "Progamming Fundamentals"]
    },
    {
      id: 3,
      image: ASSETS.CERT1,
      name: "Tools For Data Science",
      domain: "DATA SCIENCE - IBM",
      mark: 98,
      tech: ["Python", "Jupyter", "Apache MYSQL", "Data Analysis"],
      description: "Comprehensive understanding of data science tools and methodologies including data collection, cleaning, analysis, and visualization techniques.",
      issuer: "IBM",
      date: "2025",
      duration: "18 Hours",
      skills: ["Data Analysis", "Python Programming", "Jupyter Notebooks", "Data Visualization"]
    },
    {
      id: 4,
      image: ASSETS.CERT2,
      name: "Python for Data Science, AI & Development",
      domain: "DATA SCIENCE - IBM",
      mark: 99,
      tech: ["Python", "Data Types", "Libraries", "REST APIs", "Machine Learning"],
      description: "Advanced Python programming skills focused on data science applications, AI development, and building scalable data-driven solutions.",
      issuer: "IBM",
      date: "2025",
      duration: "23 Hours",
      skills: ["Python Programming", "AI Development", "REST APIs", "Machine Learning Basics"]
    },
    {
      id: 5,
      image: ASSETS.CERT3,
      name: "Databases and SQL for Data Science with Python",
      domain: "DATA SCIENCE - IBM",
      mark: 92,
      tech: ["SQL", "DDL", "DML", "Python", "Database Design"],
      description: "Expertise in database management, SQL queries, and integrating databases with Python for data science applications and analytics.",
      issuer: "IBM",
      date: "2025",
      duration: "40 Hours",
      skills: ["SQL Queries", "Database Design", "Data Modeling", "Python Integration"]
    },
   
  ];

  // Animation variants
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
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const openCertificateModal = (certificate) => {
    setSelectedCertificate(certificate);
  };

  const closeCertificateModal = () => {
    setSelectedCertificate(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 py-20 px-4">
      {/* Enhanced Header Section */}
      <motion.div
        className="pt-20 text-center mb-16 relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={headerVariants}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/10 to-transparent blur-3xl"></div>
        
        <motion.h1 
          className="text-5xl md:text-9xl font-future font-bold text-white relative mb-4"
          initial={{ scale: 1 , y : 50 }}
          whileInView={{ scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "backOut" }}
        >
          <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
            CERTIFICATES
          </span>
        </motion.h1>
        
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "200px" }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-1 bg-gradient-to-r from-red-600 to-red-400 mx-auto mb-6"
        />
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-xl text-gray-300 font-mono tracking-widest max-w-2xl mx-auto"
        >
          VALIDATION OF SKILLS | COMMITMENT TO LEARNING | PROFESSIONAL EXCELLENCE
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-lg text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed"
        >
          Official recognition of expertise and dedication to continuous learning in cutting-edge technologies. 
          Each certificate represents hours of study, practical application, and mastery of complex concepts.
        </motion.p>
      </motion.div>

      {/* Certificates Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {certificates.map((certificate, index) => (
          <motion.div
            key={certificate.id}
            variants={itemVariants}
            whileHover={{ 
              y: -15,
              scale: 1.02,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            whileTap={{ scale: 0.98 }}
            className="group relative bg-gradient-to-br from-gray-900/80 via-black to-gray-900/80 border-2 border-red-600/30 rounded-2xl overflow-hidden cursor-pointer transform-gpu"
            onClick={() => openCertificateModal(certificate)}
          >
            {/* Background Glow Effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
            />

            {/* Certificate Number Badge */}
            <motion.div 
              className="absolute -top-4 -left-4 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center border-4 border-black shadow-2xl z-20"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.4 }}
            >
              <span className="font-future font-bold text-white text-lg">{index + 1}</span>
            </motion.div>

            {/* Certificate Content */}
            <div className="h-full flex flex-col">
              {/* Image Section */}
              <div className="h-48 overflow-hidden relative">
                <motion.img 
                  src={certificate.image} 
                  alt={certificate.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500"></div>
                
                {/* Quick View Button */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <motion.button 
                    className="bg-black/80 hover:bg-red-600 p-2 rounded-lg transition-colors duration-300 border border-red-600/30"
                    onClick={(e) => {
                      e.stopPropagation();
                      openCertificateModal(certificate);
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </motion.button>
                </div>

                {/* Issuer Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-red-600/90 text-white px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest">
                    {certificate.issuer}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex-1 flex flex-col">
                <motion.h3 
                  className="text-2xl font-future font-bold text-white mb-3 group-hover:text-red-400 transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  {certificate.name}
                </motion.h3>
                
                <div className="flex items-center space-x-2 mb-4">
                  <motion.div 
                    className="w-2 h-2 bg-red-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  />
                  <span className="text-red-400 font-mono text-sm tracking-widest">{certificate.domain}</span>
                </div>

                <p className="text-gray-300 text-sm mb-6 leading-relaxed line-clamp-3">
                  {certificate.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {certificate.tech.slice(0, 4).map((tech, techIndex) => (
                      <motion.span 
                        key={techIndex}
                        className="bg-red-600/10 border border-red-600/30 text-red-400 px-3 py-1 rounded-full text-xs font-mono tracking-wide"
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(220, 38, 38, 0.2)" }}
                        transition={{ duration: 0.2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {certificate.tech.length > 4 && (
                      <span className="bg-gray-600/30 text-gray-400 px-3 py-1 rounded-full text-xs font-mono">
                        +{certificate.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Score Meter and Details */}
                <div className="mt-auto">
                  <div className="flex justify-between items-center text-sm mb-3">
                    <span className="text-gray-300 font-mono">PERFORMANCE SCORE</span>
                    <span className="text-red-400 font-bold font-mono">{certificate.mark}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 border border-gray-700 overflow-hidden">
                    <motion.div 
                      className="h-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 relative overflow-hidden"
                      initial={{ width: 0 }}
                      animate={{ width: `${certificate.mark}%` }}
                      transition={{ duration: 1.5, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 animate-pulse"></div>
                    </motion.div>
                  </div>
                  
                  <div className="flex justify-between items-center mt-3 text-xs text-gray-400 font-mono">
                    <span>{certificate.date}</span>
                    <span>{certificate.duration}</span>
                  </div>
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
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <motion.button 
          onClick={() => navigate('/contact')}
          className="group relative px-12 py-4 bg-transparent border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all duration-500 hover:text-white"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">GET IN TOUCH</span>
          <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
        </motion.button>
      </motion.div>

      {/* Certificate Modal */}
      {selectedCertificate && (
        <motion.div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCertificateModal}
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
                <div>
                  <h3 className="text-4xl font-future text-white mb-2">{selectedCertificate.name}</h3>
                  <p className="text-red-400 font-mono text-lg">{selectedCertificate.domain}</p>
                </div>
                <motion.button 
                  onClick={closeCertificateModal}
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
                src={selectedCertificate.image} 
                alt={selectedCertificate.name}
                className="w-full h-full object-cover rounded-xl mb-6 border border-red-600/30"
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-future text-white mb-4">Certificate Details</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Issuer:</span>
                      <span className="text-white font-mono">{selectedCertificate.issuer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Date Completed:</span>
                      <span className="text-white font-mono">{selectedCertificate.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white font-mono">{selectedCertificate.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Performance Score:</span>
                      <span className="text-red-400 font-mono font-bold">{selectedCertificate.mark}%</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xl font-future text-white mb-4">Skills Acquired</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCertificate.skills.map((skill, index) => (
                      <span key={index} className="bg-red-600/20 text-red-400 px-3 py-2 rounded-lg text-sm font-mono border border-red-600/30">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="text-xl font-future text-white mb-4">Description</h4>
                <p className="text-gray-300 leading-relaxed">
                  {selectedCertificate.description}
                </p>
              </div>
              
              <div className="mt-6">
                <h4 className="text-xl font-future text-white mb-4">Technologies Covered</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedCertificate.tech.map((tech, index) => (
                    <motion.span 
                      key={index} 
                      className="bg-red-600/20 text-red-400 px-4 py-2 rounded-full text-sm font-mono border border-red-600/30"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Certificates;