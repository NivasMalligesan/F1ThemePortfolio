import React from 'react'
import ASSETS from '../assets/assets'
import { motion } from 'framer-motion';

const TechStackCom = () => {
  const logosForDis = [
    { src: ASSETS.java, name: "Java" },
    { src: ASSETS.python, name: "Python" },
    { src: ASSETS.C, name: "c" },
    { src: ASSETS.Flutter, name: "Flutter" },
    { src: ASSETS.Dart, name: "Dart" },
    { src: ASSETS.react, name: "React" },
    { src: ASSETS.tailwindcss, name: "Tailwind CSS" },
    { src: ASSETS.Mysql, name: "MySQL" },

    { src: ASSETS.html, name: "HTML5" },
    { src: ASSETS.css, name: "CSS3" },
    { src: ASSETS.figma, name: "Figma" },
    { src: ASSETS.express, name: "Express.js" },
    
  ];


  // Animation variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center py-20 px-4  bg-gradient-to-bl from-red-950 to-black relative overflow-hidden">


      <div className="relative z-10 w-full max-w-full">
        {/* Enhanced F1 Style Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-block relative">
            <h1
              className="text-4xl md:text-7xl font-future font-bold text-white relative"
            >
              <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
                TECHSTACK
              </span>
            </h1>

          </div>
          <motion.p
            className="text-lg md:text-xl text-gray-300 mt-6 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Technologies and tools I use to bring ideas to life
          </motion.p>
        </motion.div>

      

        {/* Skills Grid Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 py-10 gap-6 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {logosForDis.map((logo, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2, // 👈 adds a delay for each card
                ease: "easeOut",
              }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-red-500/30 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-12 w-auto mb-4"
                />
                <h3 className="text-white font-semibold text-lg mb-2">{logo.name}</h3>
              </div>
            </motion.div>
          ))}

        </motion.div>

      </div>
    </div>
  )
}

export default TechStackCom