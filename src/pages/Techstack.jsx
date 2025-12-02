import React from 'react';
import ASSETS from '../assets/assets';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Techstack = () => {
  const navigate = useNavigate();

  const technologies = [
    {
      src: ASSETS.java,
      name: "Java",
      description: "Object-oriented programming language for building scalable enterprise applications and Android development"
    },
    {
      src: ASSETS.python,
      name: "Python",
      description: "Versatile language for web development, data science, AI/ML, and automation with extensive libraries"
    },
    {
      src: ASSETS.C,
      name: "C Programming",
      description: "Foundation language for system programming, embedded systems, and understanding computer architecture"
    },
    {
      src: ASSETS.Flutter,
      name: "Flutter ",
      description: "Cross-platform UI framework using Dart to build responsive and high-performance mobile and web applications from a single codebase"
  
    },
    {
      src: ASSETS.Dart,
      name: "Dart",
      description: "Fast, object-oriented language with strong typing, primarily used with Flutter to build high-performance cross-platform apps."
  
    },
    {
      src: ASSETS.react,
      name: "React",
      description: "Modern JavaScript library for building interactive user interfaces with component-based architecture"
    },
    {
      src: ASSETS.tailwindcss,
      name: "Tailwind CSS",
      description: "Utility-first CSS framework for rapidly building custom designs without leaving your HTML"
    },
    {
      src: ASSETS.html,
      name: "HTML5",
      description: "Markup language for structuring web content with semantic elements and modern APIs"
    },
    {
      src: ASSETS.css,
      name: "CSS3",
      description: "Styling language for creating responsive layouts, animations, and modern web designs"
    },
    {
      src: ASSETS.figma,
      name: "Figma",
      description: "Collaborative design tool for creating prototypes, UI/UX designs, and design systems"
    },
   
    {
      src: ASSETS.Mysql,
      name: "MySQL",
      description: "Relational database management system for structured data storage and complex queries"
    },
    {
      src: ASSETS.github,
      name: "Git",
      description: "Version control system for tracking code changes and collaborative software development"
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
    hidden: { y: 60, opacity: 0, scale: 0.8 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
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

  return (
    <div className=" min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 py-20 px-4">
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
          className="text-6xl md:text-9xl font-future font-bold text-white relative mb-4"
                   initial={{ scale: 1 , y : 50 }}
          whileInView={{ scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "backOut" }}
        >
          <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
            TECHSTACK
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
          TECHNOLOGIES & TOOLS THAT POWER MY INNOVATION
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-lg text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed"
        >
          A comprehensive collection of programming languages, frameworks, and tools I use to transform ideas into 
          high-performance digital solutions. Each technology is carefully selected for its strengths in building 
          scalable, efficient, and user-friendly applications.
        </motion.p>
      </motion.div>

      {/* Tech Stack Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {technologies.map((tech, index) => (
          <motion.div
            key={tech.name}
            variants={itemVariants}
            whileHover={{ 
              y: -10,
              scale: 1.02,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            whileTap={{ scale: 0.98 }}
            className="group relative bg-gradient-to-br from-gray-900/80 via-black to-gray-900/80 border-2 border-red-600/30 rounded-2xl p-6 backdrop-blur-sm cursor-pointer overflow-hidden"
          >
            {/* Background Glow Effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
            />

            {/* Tech Content */}
            <div className="relative z-10">
              {/* Logo and Name */}
              <div className="flex flex-col items-center text-center mb-4">
                <motion.div 
                  className="mb-4 p-4 bg-black/40 rounded-2xl border  transition-all duration-300"
                  transition={{ duration: 0.5 }}
                >
                  <img
                    src={tech.src}
                    alt={tech.name}
                    className="h-16 w-16 object-contain filter group-hover:brightness-110 transition-all duration-300"
                  />
                </motion.div>
                
                <motion.h3 
                  className="text-2xl font-future font-bold text-white mb-2 group-hover:text-red-400 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {tech.name}
                </motion.h3>
              </div>

              {/* Description */}
              <motion.p 
                className="text-gray-300 text-sm leading-relaxed text-center group-hover:text-gray-200 transition-colors duration-300"
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1 }}
              >
                {tech.description}
              </motion.p>

              {/* Active Indicator */}
              <motion.div 
                className="w-3 h-3 bg-red-500 rounded-full mx-auto mt-4 opacity-0 group-hover:opacity-100"
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  delay: index * 0.2
                }}
              />
            </div>

            {/* Hover Speed Lines */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/5 to-transparent animate-pulse"></div>
            </div>

      </motion.div>
        ))}
      </motion.div>

      {/* Tech Stats Section */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {[
          { value: technologies.length, label: 'TECHNOLOGIES', color: 'text-red-400' },
          { value: '15+', label: 'PROJECTS BUILT', color: 'text-red-400' },
          { value: '2K+', label: 'CODE HOURS', color: 'text-red-400' },
          { value: '100%', label: 'VERSATILITY', color: 'text-red-400' },
        ].map((stat, index) => (
          <motion.div 
            key={stat.label}
            className="text-center group"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className={`text-3xl md:text-4xl font-future font-bold ${stat.color} mb-2`}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "backOut"
              }}
            >
              {stat.value}
            </motion.div>
            <div className="text-xs text-gray-400 font-mono tracking-widest uppercase">
              {stat.label}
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
          onClick={() => navigate('/projects')}
          className="group relative px-12 py-4 bg-transparent border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all duration-500 hover:text-white"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">SEE MY PROJECTS</span>
          <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          
          {/* Corner Accents */}
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </motion.button>
      </motion.div>

  
    </div>
  );
};

export default Techstack;