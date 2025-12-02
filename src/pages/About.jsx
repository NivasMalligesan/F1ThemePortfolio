import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PiStudentFill } from "react-icons/pi";
import { GiBlackBook } from "react-icons/gi";
import { FaCode, FaGraduationCap, FaBriefcase } from "react-icons/fa";

const About = () => {
    const navigate = useNavigate();

    // Animation variants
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
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const cardVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "backOut"
            }
        }
    };

    return (
        <div className=" min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 py-20 px-4">
            {/* Header Section */}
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
                            ABOUT
                        </span>
                    </h1>
                </motion.div>
                <motion.p 
                    variants={itemVariants}
                    className="text-xl text-gray-300 mt-6 font-mono max-w-2xl mx-auto"
                >
                    Passionate Developer • AI & Data Science Student • Full Stack Enthusiast
                </motion.p>
            </motion.div>
            </div>

            {/* Main Content Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Left Column - Bio & Tech Stack */}
                <div className="space-y-8">
                    {/* Bio Card */}
                    <motion.div
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="bg-gradient-to-br from-gray-900/80 to-black border-2 border-red-600/30 rounded-2xl p-8 backdrop-blur-sm"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-3 h-12 bg-red-600 rounded-full"></div>
                            <h2 className="text-3xl font-future text-white">PROFILE</h2>
                        </div>
                        <p className="text-gray-300 text-lg leading-relaxed">
                        <span className="text-red-400 font-semibold">I'm a passionate and evolving developer</span> with a strong foundation in core technologies such as <span className="text-red-300">Java, Python, React, Flutter, Dart, SQL, and modern full-stack tools</span>. What started as curiosity has grown into a dedicated pursuit of building efficient, user-centric applications across web and mobile platforms.
                       </p>
                        <p className="text-gray-300 text-lg leading-relaxed mt-4">
                             My journey from having <span className="text-red-300">zero understanding of programming</span> to developing full-scale projects reflects my belief in continuous learning, problem-solving, and innovation. I aim to design solutions that are not only technically strong but also meaningful and impactful.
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
                            My technical toolkit includes proficiency in Java ,Python, C, Data structure and Algorithms. My expertise is complemented by a strong foundation in practical experience in applying them to real-world problems.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {['JAVA','PYTHON','FLUTTER','DART','REACT', 'SQL', 'EXPRESS', 'NODE.JS', 'C'].map((tech, index) => (
                                <motion.span
                                    key={tech}
                                    className="bg-red-600/10 border border-red-600/30 text-red-400 px-4 py-2 rounded-full text-sm font-mono tracking-wider"
                                    whileHover={{ scale: 1.05, backgroundColor: "rgba(220, 38, 38, 0.2)" }}
                                    transition={{ duration: 0.3 }}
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

                {/* Right Column - Education & Experience */}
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
                            {/* High School */}
                            <motion.div 
                                className="flex gap-4 p-4 bg-black/30 rounded-xl border border-red-600/20 hover:border-red-600/50 transition-all duration-300"
                                whileHover={{ x: 5 }}
                            >
                                <GiBlackBook className="text-red-500 text-xl mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="text-white font-bold text-lg">Student</h3>
                                    <p className="text-gray-400 font-mono text-sm">Sri Vijay Vidyalaya Matric.Hr.Sec.School - Hosur</p>
                                    <p className="text-red-400 font-mono text-xs mt-1">2023</p>
                                </div>
                            </motion.div>

                            {/* College */}
                            <motion.div 
                                className="flex gap-4 p-4 bg-black/30 rounded-xl border border-red-600/20 hover:border-red-600/50 transition-all duration-300"
                                whileHover={{ x: 5 }}
                            >
                                <PiStudentFill className="text-red-500 text-xl mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="text-white font-bold text-lg">B.Tech - AI & Data Science</h3>
                                    <p className="text-gray-400 font-mono text-sm">Bannari Amman Institute Of Technology - Sathyamangalam</p>
                                    <p className="text-red-400 font-mono text-xs mt-1">2027</p>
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
                            {/* Google Ambassador */}
                            <motion.div 
                                className="flex gap-4 p-4 bg-black/30 rounded-xl border border-red-600/20 hover:border-red-600/50 transition-all duration-300"
                                whileHover={{ x: 5 }}
                            >
                                <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-white font-bold text-xs">G</span>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-lg">Google Student Ambassador</h3>
                                    <p className="text-gray-400 font-mono text-sm">Bannari Amman Institute Of Technology</p>
                                    <p className="text-red-400 font-mono text-xs mt-1">2027</p>
                                </div>
                            </motion.div>

                            {/* Luisant Internship */}
                            <motion.div 
                                className="flex gap-4 p-4 bg-black/30 rounded-xl border border-red-600/20 hover:border-red-600/50 transition-all duration-300"
                                whileHover={{ x: 5 }}
                            >
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-white font-bold text-xs">L</span>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-lg">Full Stack Developer - Intern</h3>
                                    <p className="text-gray-400 font-mono text-sm">Luisant Software Solution - Coimbatore</p>
                                    <p className="text-red-400 font-mono text-xs mt-1">August 2025 - November 2025</p>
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
                                { value: '5+', label: 'PROJECTS', color: 'text-red-400' },
                                { value: '2K+', label: 'CODE HOURS', color: 'text-red-400' },
                                { value: '3', label: 'CERTIFICATES', color: 'text-red-400' },
                                { value: '2', label: 'EXPERIENCE', color: 'text-red-400' },
                            ].map((stat, index) => (
                                <motion.div 
                                    key={stat.label}
                                    className="group"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <motion.div 
                                        className={`text-3xl font-future font-bold ${stat.color} mb-2`}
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
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Call to Action */}
            <motion.div 
                className="flex justify-center mt-16"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <motion.button 
                    onClick={() => navigate('/projects')}
                    className="group relative px-12 py-4 bg-transparent border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all duration-500 hover:text-white"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <span className="relative z-10">VIEW MY PROJECTS</span>
                    <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </motion.button>
            </motion.div>
        </div>
    );
};

export default About;