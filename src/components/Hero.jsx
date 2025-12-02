import React, { useState, useEffect } from "react";
import TextType from './TextType';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { value: "05+", label: "PROJECTS BUILT" },
    { value: "01+", label: "YEARS EXPERIENCE" },
  ];

  // Auto-rotate stats
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [stats.length]);

  const handleViewProjects = () => {
    navigate('/projects');
  };

  const handleAbout = () => {
    navigate('/about');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut", type: "spring" }}
      className="relative w-full max-w-2xl p-8 sm:p-12 bg-black/70 backdrop-blur-xl border-2 border-red-600/40 rounded-2xl shadow-2xl overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated Background Elements */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-600/10"
        animate={{ 
          background: isHovered 
            ? ["linear-gradient(45deg, rgba(220,38,38,0.05) 0%, transparent 50%, rgba(220,38,38,0.1) 100%)", "linear-gradient(135deg, rgba(220,38,38,0.1) 0%, transparent 50%, rgba(220,38,38,0.05) 100%)"]
            : "linear-gradient(45deg, rgba(220,38,38,0.05) 0%, transparent 50%, rgba(220,38,38,0.05) 100%)"
        }}
        transition={{ duration: 2, repeat: isHovered ? Infinity : 0, repeatType: "reverse" }}
      />
      
      {/* Speed Lines Effect */}
      <motion.div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={isHovered ? { x: [0, 100] } : { x: 0 }}
        transition={{ duration: 0.8, repeat: isHovered ? Infinity : 0, repeatType: "loop" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/10 to-transparent transform -skew-x-12" />
      </motion.div>

  
      {/* F1 Style Header */}
      <div className="flex items-center justify-between mb-6 sm:mb-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "backOut" }}
          className="text-red-400 font-mono text-xs sm:text-sm tracking-widest border border-red-500/50 px-4 py-2 rounded-full bg-red-500/10 backdrop-blur-sm hover:bg-red-500/20 transition-all duration-300 cursor-default"
          whileHover={{ scale: 1.05, y: -1 }}
          whileTap={{ scale: 0.95 }}
        >
          Artificial Intelligence & Data Science
        </motion.div>
        
        <motion.div 
          className="text-red-500 font-orbitron text-sm sm:text-base font-bold bg-red-500/10 px-3 py-1 rounded-lg border border-red-500/30"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{ scale: 1.1, backgroundColor: "rgba(220, 38, 38, 0.2)" }}
        >
          #33
        </motion.div>
      </div>

      {/* Driver Name - Enhanced F1 Style */}
      <motion.div 
        className="mb-6 relative "
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h1 className="text-4xl    lg:text-5xl font-bold text-white mb-2 leading-tight tracking-tighter font-audiowide gradient-text">
          Nivas Malligesan
        </h1>
        
        {/* Animated Underline */}
        <motion.div 
          className="h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent mt-2"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1, delay: 1.5 }}
        />
      </motion.div>

      {/* Racing Tagline */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
        className="text-red-300 font-orbitron text-lg sm:text-xl mb-8 tracking-widest border-l-4 border-red-500 pl-4 py-3 bg-red-500/5 rounded-r-lg backdrop-blur-sm relative overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-red-600/10 to-red-600/0"
          animate={{ x: [-100, 100] }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
        />
        <span className="relative z-10">ENGINEERING VISION | PRECISION | PERFORMANCE</span>
      </motion.div>

      {/* Enhanced Racing Stats */}
      <motion.div 
        className="grid grid-cols-2 gap-4 mb-10 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className={`text-center p-4 rounded-xl border border-red-500/20 bg-black/30 backdrop-blur-sm transition-all duration-500 ${
              index === currentStat ? 'scale-105 border-red-500/50 bg-red-500/10' : 'scale-100'
            }`}
            whileHover={{ scale: 1.05, y: -2, borderColor: "rgba(220, 38, 38, 0.5)" }}
          >
            <motion.div 
              className="text-red-400 font-orbitron text-2xl sm:text-3xl mb-2 font-bold"
              key={currentStat}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {stat.value}
            </motion.div>
            <div className="text-white/70 text-xs font-mono tracking-wider">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Enhanced Action Buttons */}
      <motion.div 
        className="flex flex-col sm:flex-row gap-4 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <motion.button 
          onClick={handleViewProjects}
          className="flex-1 px-8 py-4 bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white font-orbitron font-bold text-sm tracking-widest rounded-xl hover:from-red-700 hover:to-red-600 transition-all duration-300 border-2 border-red-500/50 shadow-lg relative overflow-hidden group/btn"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative z-10">VIEW PROJECTS</span>
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
            animate={{ x: isHovered ? [0, 100] : 0 }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "loop" }}
          />
          <div className="absolute top-0 left-0 w-2 h-full bg-white/30 transform -skew-x-12 group-hover/btn:left-full transition-all duration-500" />
        </motion.button>
        
        <motion.button 
          onClick={handleAbout}
          className="flex-1 px-8 py-4 bg-transparent text-white font-orbitron font-bold text-sm tracking-widest rounded-xl border-2 border-red-500/50 hover:bg-red-500/10 hover:border-red-500/70 transition-all duration-300 relative overflow-hidden group/btn2"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative z-10">ABOUT ME</span>
          <motion.div 
            className="absolute inset-0 bg-red-500/5 opacity-0 group-hover/btn2:opacity-100 transition-opacity duration-300"
          />
        </motion.button>
      </motion.div>

      {/* Floating Tech Badges */}
      <motion.div 
        className="absolute -bottom-4 -right-4 opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >

      </motion.div>
    </motion.div>
  );
};

export default Hero;