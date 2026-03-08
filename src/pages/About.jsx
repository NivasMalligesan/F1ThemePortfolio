import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaCode, FaGraduationCap, FaBriefcase } from "react-icons/fa";
import { GiBlackBook } from "react-icons/gi";
import { PiStudentFill } from "react-icons/pi";

const About = () => {
  const navigate = useNavigate();

  const cardVariants = {
    hidden: { scale: 0.92, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 py-20 px-4">

      {/* Header */}
      <div className="flex justify-start md:px-26">
        <motion.div
          className="mt-20 text-start mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="relative inline-block">
            <div className="absolute -inset-4 bg-red-600/20 blur-xl rounded-full" />
            <h1 className="text-6xl md:text-8xl font-future font-bold text-white relative">
              <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
                ABOUT
              </span>
            </h1>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 mt-6 font-mono max-w-2xl"
          >
            Full-Stack Developer • AI & Data Science Student • Java & React Specialist
          </motion.p>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Left Column */}
        <div className="space-y-8">

          {/* Profile Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900/80 to-black border-2 border-red-600/30 rounded-2xl p-8 backdrop-blur-sm"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-3 h-12 bg-red-600 rounded-full" />
              <h2 className="text-3xl font-future text-white">PROFILE</h2>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed">
              <span className="text-red-400 font-semibold">I'm a passionate full-stack developer</span> who builds scalable, production-grade web applications using{' '}
              <span className="text-red-300">Java Spring Boot, React.js, and MySQL</span>. I have hands-on experience shipping real features — from REST API design to responsive frontends.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mt-4">
              I bring strong fundamentals in <span className="text-red-300">Data Structures, Algorithms, and OOP</span>, and I'm driven by a desire to solve real-world problems through clean, efficient code.
            </p>
          </motion.div>

          {/* Tech Stack Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900/80 to-black border-2 border-red-600/30 rounded-2xl p-8 backdrop-blur-sm"
          >
            <div className="flex items-center gap-4 mb-6">
              <FaCode className="text-red-600 text-2xl" />
              <h2 className="text-3xl font-future text-white">TECH STACK</h2>
            </div>
            <p className="text-gray-300 text-lg mb-6">
              Core stack: Java, Spring Boot, React.js, MySQL, HTML5, CSS3, Tailwind CSS — with strong foundations in DSA, OOP, System Design, and RESTful API development.
            </p>
            <div className="flex flex-wrap gap-3">
              {['JAVA', 'REACT.JS', 'SPRING BOOT', 'MYSQL', 'HTML5', 'CSS3', 'TAILWIND CSS', 'DSA', 'OOP'].map((tech) => (
                <motion.span
                  key={tech}
                  className="bg-red-600/10 border border-red-600/30 text-red-400 px-4 py-2 rounded-full text-sm font-mono tracking-wider"
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(220, 38, 38, 0.2)" }}
                  transition={{ duration: 0.2 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
            <motion.button
              onClick={() => navigate('/techstack')}
              className="w-full mt-6 py-3 border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest rounded-lg hover:bg-red-600 hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              VIEW FULL TECH STACK
            </motion.button>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">

          {/* Education Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900/80 to-black border-2 border-red-600/30 rounded-2xl p-8 backdrop-blur-sm"
          >
            <div className="flex items-center gap-4 mb-6">
              <FaGraduationCap className="text-red-600 text-2xl" />
              <h2 className="text-3xl font-future text-white">EDUCATION</h2>
            </div>
            <div className="space-y-6">
              <motion.div
                className="flex gap-4 p-4 bg-black/30 rounded-xl border border-red-600/20 hover:border-red-600/50 transition-colors duration-300"
                whileHover={{ x: 5 }}
              >
                <GiBlackBook className="text-red-500 text-xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold text-lg">12th Grade — PCM + Biology</h3>
                  <p className="text-gray-400 font-mono text-sm">Sri Vijay Vidyalaya Matric.Hr.Sec.School — Hosur</p>
                  <p className="text-red-400 font-mono text-xs mt-1">90.1% · 2023</p>
                </div>
              </motion.div>

              <motion.div
                className="flex gap-4 p-4 bg-black/30 rounded-xl border border-red-600/20 hover:border-red-600/50 transition-colors duration-300"
                whileHover={{ x: 5 }}
              >
                <PiStudentFill className="text-red-500 text-xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold text-lg">B.Tech — AI & Data Science</h3>
                  <p className="text-gray-400 font-mono text-sm">Bannari Amman Institute of Technology — Sathyamangalam</p>
                  <p className="text-red-400 font-mono text-xs mt-1">CGPA: 8.15 · 2023 – 2027</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Experience Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900/80 to-black border-2 border-red-600/30 rounded-2xl p-8 backdrop-blur-sm"
          >
            <div className="flex items-center gap-4 mb-6">
              <FaBriefcase className="text-red-600 text-2xl" />
              <h2 className="text-3xl font-future text-white">EXPERIENCE</h2>
            </div>
            <div className="space-y-6">
              {/* Luisant */}
              <motion.div
                className="flex gap-4 p-4 bg-black/30 rounded-xl border border-red-600/20 hover:border-red-600/50 transition-colors duration-300"
                whileHover={{ x: 5 }}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xs">L</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Web Developer — Intern</h3>
                  <p className="text-gray-400 font-mono text-sm">Luisant Software Solutions · Coimbatore</p>
                  <p className="text-red-400 font-mono text-xs mt-1">Aug 2025 – Dec 2025</p>
                  <ul className="mt-3 space-y-1">
                    {[
                      'Built full-stack features with React.js, Java Spring Boot & MySQL',
                      'Developed and integrated RESTful APIs',
                      'Improved UI performance and state management',
                      'Collaborated on code reviews and Git workflows',
                    ].map((point, i) => (
                      <li key={i} className="text-gray-400 text-sm flex gap-2">
                        <span className="text-red-500 mt-1">▸</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Google Ambassador */}
              <motion.div
                className="flex gap-4 p-4 bg-black/30 rounded-xl border border-red-600/20 hover:border-red-600/50 transition-colors duration-300"
                whileHover={{ x: 5 }}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xs">G</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Google Student Ambassador</h3>
                  <p className="text-gray-400 font-mono text-sm">Bannari Amman Institute of Technology · GDSC Member</p>
                  <p className="text-gray-400 text-sm mt-2 flex gap-2">
                    <span className="text-red-500 mt-1">▸</span>
                    Conducted technical workshops for students
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900/80 to-black border-2 border-red-600/30 rounded-2xl p-8 backdrop-blur-sm"
          >
            <div className="grid grid-cols-2 gap-6 text-center">
              {[
                { value: '5+',   label: 'PROJECTS' },
                { value: '2K+',  label: 'CODE HOURS' },
                { value: '8.15', label: 'CGPA' },
                { value: '90.1%',label: '12TH SCORE' },
              ].map((stat, index) => (
                <motion.div key={stat.label} whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                  <motion.div
                    className="text-3xl font-future font-bold text-red-400 mb-2"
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
            </div>
          </motion.div>
        </div>
      </div>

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
          <span className="relative z-10">VIEW MY PROJECTS</span>
          <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </motion.button>
      </motion.div>
    </div>
  );
};

export default About;