import React from 'react';
import ASSETS from '../assets/assets';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const TechStackCom = () => {
  // ✅ Updated to match CV — Java, React, Spring Boot, MySQL, HTML, CSS, Tailwind, DSA
  const techStack = [
    {
      src: ASSETS.java,
      name: "Java",
      tag: "Core Language",
    },
    {
      src: ASSETS.react,
      name: "React.js",
      tag: "Frontend",
    },
    {
      // Spring Boot official icon from devicons CDN
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
      name: "Spring Boot",
      tag: "Backend",
    },
    {
      src: ASSETS.Mysql,
      name: "MySQL",
      tag: "Database",
    },
    {
      src: ASSETS.html,
      name: "HTML5",
      tag: "Markup",
    },
    {
      src: ASSETS.css,
      name: "CSS3",
      tag: "Styling",
    },
    {
      src: ASSETS.tailwindcss,
      name: "Tailwind CSS",
      tag: "Styling",
    },
    {
      // Generic algorithm/logic icon for DSA
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      name: "DSA & OOP",
      tag: "Core Skill",
    },
  ];

  return (
    <div className="w-full flex flex-col items-center justify-center py-20 px-4 bg-gradient-to-bl from-red-950 to-black relative overflow-hidden">
      <div className="relative z-10 w-full max-w-full">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-7xl font-future font-bold text-white relative">
            <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
              TECHSTACK
            </span>
          </h1>
          <motion.p
            className="text-lg md:text-xl text-gray-300 mt-6 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Technologies I use to build real-world, production-grade solutions
          </motion.p>
        </motion.div>

        {/* Tech Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 py-10 gap-6 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-red-500/40 transition-colors duration-300 group cursor-default"
            >
              <div className="flex flex-col items-center text-center">
                <img
                  src={tech.src}
                  alt={tech.name}
                  className="h-12 w-auto mb-4 group-hover:brightness-125 transition-all duration-300"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className="text-white font-semibold text-lg mb-1">{tech.name}</h3>
                <span className="text-red-400 font-mono text-xs tracking-widest uppercase">{tech.tag}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {[
            { value: '8+',   label: 'TECHNOLOGIES' },
            { value: '5+',   label: 'PROJECTS BUILT' },
            { value: '2K+',  label: 'CODE HOURS' },
            { value: '8.15', label: 'CGPA' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl font-future font-bold text-red-400 mb-1">{stat.value}</div>
              <div className="text-xs text-gray-400 font-mono tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default TechStackCom;