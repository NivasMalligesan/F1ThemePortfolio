import React from 'react';
import ASSETS from '../assets/assets';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { y: 40, opacity: 0, scale: 0.9 },
  visible: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

const Techstack = () => {
  const navigate = useNavigate();

  // ✅ Updated from CV: Java, React, Spring Boot, MySQL, HTML, CSS, Tailwind, DSA/OOP
  const technologies = [
    {
      src: ASSETS.java,
      name: "Java",
      tag: "Core Language",
      description: "Primary language for backend development, OOP, data structures, and building scalable Spring Boot applications.",
    },
    {
      src: ASSETS.react,
      name: "React.js",
      tag: "Frontend",
      description: "Building interactive, component-based UIs with hooks, state management, and responsive design.",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
      name: "Spring Boot",
      tag: "Backend",
      description: "Designing and building RESTful APIs, production-grade backend services, and backend integration.",
    },
    {
      src: ASSETS.Mysql,
      name: "MySQL",
      tag: "Database",
      description: "Relational database design, complex SQL queries, schema management, and backend data integration.",
    },
    {
      src: ASSETS.html,
      name: "HTML5",
      tag: "Markup",
      description: "Semantic HTML markup for structuring web content and building accessible, SEO-friendly pages.",
    },
    {
      src: ASSETS.css,
      name: "CSS3",
      tag: "Styling",
      description: "Responsive layouts, animations, flexbox, grid, and custom styling for polished web UIs.",
    },
    {
      src: ASSETS.tailwindcss,
      name: "Tailwind CSS",
      tag: "Styling",
      description: "Utility-first CSS framework for rapidly building consistent, responsive designs without custom CSS.",
    },
    {
      src: ASSETS.github,
      name: "Git & GitHub",
      tag: "Version Control",
      description: "Version control, collaborative development, code reviews, branching strategies, and production workflows.",
    },
  ];

  // Core skills (non-tech-icon)
  const coreSkills = [
    { name: "Data Structures & Algorithms", level: 85 },
    { name: "Object-Oriented Design", level: 90 },
    { name: "RESTful API Design", level: 88 },
    { name: "Debugging & Code Review", level: 85 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 py-20 px-4">

      {/* Header */}
      <motion.div
        className="pt-20 text-center mb-16 relative"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="text-6xl md:text-9xl font-future font-bold text-white relative mb-4">
          <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
            TECHSTACK
          </span>
        </h1>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "200px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-1 bg-gradient-to-r from-red-600 to-red-400 mx-auto mb-6"
        />
        <p className="text-xl text-gray-300 font-mono tracking-widest max-w-2xl mx-auto">
          TECHNOLOGIES THAT POWER MY PRODUCTION APPS
        </p>
      </motion.div>

      {/* Tech Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {technologies.map((tech) => (
          <motion.div
            key={tech.name}
            variants={itemVariants}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="group relative bg-gradient-to-br from-gray-900/80 via-black to-gray-900/80 border-2 border-red-600/30 rounded-2xl p-6 backdrop-blur-sm cursor-default overflow-hidden hover:border-red-500/50 transition-colors duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 p-4 bg-black/40 rounded-2xl transition-all duration-300 group-hover:bg-black/60">
                <img
                  src={tech.src}
                  alt={tech.name}
                  className="h-16 w-16 object-contain group-hover:brightness-110 transition-all duration-300"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="text-2xl font-future font-bold text-white mb-1 group-hover:text-red-400 transition-colors duration-300">
                {tech.name}
              </h3>
              <span className="text-red-400 font-mono text-xs tracking-widest mb-3 uppercase">{tech.tag}</span>
              <p className="text-gray-300 text-sm leading-relaxed text-center">
                {tech.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Core Skills Section */}
      <motion.div
        className="max-w-3xl mx-auto mt-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-future text-white text-center mb-10">
          <span className="bg-gradient-to-r from-white to-red-400 bg-clip-text text-transparent">
            CORE SKILLS
          </span>
        </h2>
        <div className="space-y-6">
          {coreSkills.map((skill, index) => (
            <div key={skill.name}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300 font-mono text-sm tracking-wide">{skill.name}</span>
                <span className="text-red-400 font-bold font-mono text-sm">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2 border border-gray-700 overflow-hidden">
                <motion.div
                  className="h-2 rounded-full bg-gradient-to-r from-red-600 to-red-400"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {[
          { value: technologies.length, label: 'TECHNOLOGIES' },
          { value: '5+',   label: 'PROJECTS BUILT' },
          { value: '2K+',  label: 'CODE HOURS' },
          { value: '8.15', label: 'CGPA' },
        ].map((stat, index) => (
          <motion.div key={stat.label} className="text-center" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
            <motion.div
              className="text-3xl md:text-4xl font-future font-bold text-red-400 mb-2"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "backOut" }}
            >
              {stat.value}
            </motion.div>
            <div className="text-xs text-gray-400 font-mono tracking-widest uppercase">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        className="flex justify-center mt-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <motion.button
          onClick={() => navigate('/projects')}
          className="group relative px-12 py-4 bg-transparent border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest uppercase rounded-full overflow-hidden transition-colors duration-300 hover:text-white"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">SEE MY PROJECTS</span>
          <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Techstack;