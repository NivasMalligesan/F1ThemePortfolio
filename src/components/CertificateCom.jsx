import React from 'react'
import ASSETS from '../assets/assets'
import { motion } from 'framer-motion';

const CertificateCom = () => {
  const certificates = [
    {
      id: 1,
      image: ASSETS.CERT1,
      name: "Tools For Data Science",
      domain: "DATA SCIENCE - IBM",
      mark: 98,
      tech: ["Python", "Jupyter", "Apache MYSQL"]
    },
    {
      id: 2,
      image: ASSETS.CERT2,
      name: "Python for Data Science, AI & Development",
      domain: "DATA SCIENCE - IBM",
      mark: 99,
      tech: ["Python", "Data types", "Libraries ", "REST APIs"]
    },
    {
      id: 3,
      image: ASSETS.CERT3,
      name: "Databases and SQL for Data Science with Python",
      domain: "DATA SCIENCE - IBM",
      mark: 92,
      tech: ["SQL", "DDL", "DML", "Python"]
    },
  ]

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
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const progressVariants = {
    hidden: { width: 0 },
    visible: {
      width: "100%",
      transition: {
        duration: 1.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className='px-4 md:px-15 py-5 bg-gradient-to-b from-black to-red-950 min-h-screen'>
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
                CERTIFICATES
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
              EXPLORE | LEARN | CONQUER
            </motion.h3>
            <div className='h-px w-20 bg-gradient-to-l from-transparent to-red-600'></div>
          </div>
        </motion.div>

        {/* F1 Grid Layout */}
        <motion.div 
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12'
          variants={containerVariants}
        >
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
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
            >
              {/* Certificate Number Badge - F1 Car Number Style */}
              <motion.div 
                className='absolute -top-3 -left-3 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center border-4 border-black shadow-lg z-20'
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.3 }}
              >
                <span className='font-future font-bold text-white text-lg'>{index + 1}</span>
              </motion.div>

              {/* Certificate Content */}
              <div className='h-full flex flex-col'>
                {/* Image Section */}
                <div className='h-48 overflow-hidden rounded-t-xl relative'>
                  <img 
                    src={certificate.image} 
                    alt={certificate.name}
                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                  />
                  {/* Gradient Overlay */}
                  <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500'></div>
                  
                  {/* Quick View Button */}
                  <div className='absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                    <button 
                      className='bg-black/70 hover:bg-red-600 p-2 rounded-full transition-colors duration-300'
                      onClick={(e) => {
                        e.stopPropagation();
                        // Add certificate view functionality here
                      }}
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Content Section */}
                <div className='p-6 flex-1 flex flex-col'>
                  <h3 className='text-2xl font-bold text-white mb-2 font-future tracking-wide group-hover:text-red-400 transition-colors duration-300'>
                    {certificate.name}
                  </h3>
                  
                  <div className='flex items-center space-x-2 mb-3'>
                    <motion.div 
                      className='w-3 h-3 bg-red-500 rounded-full'
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <p className='text-red-400 font-mono text-sm tracking-widest'>{certificate.domain}</p>
                  </div>

                  {/* Tech Stack - F1 Pit Crew Style */}
                  <div className='mb-6'>
                    <div className='flex flex-wrap gap-2'>
                      {certificate.tech.map((tech, techIndex) => (
                        <motion.span 
                          key={techIndex}
                          className='bg-red-600/10 border border-red-600/30 text-red-400 px-3 py-1 rounded-full text-xs font-mono tracking-wide hover:bg-red-600/20 transition-colors duration-300 cursor-default'
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: techIndex * 0.1 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Score Meter - F1 Telemetry Style */}
                  {certificate.mark && (
                    <div className='mt-auto'>
                      <div className='flex justify-between items-center text-sm mb-3'>
                        <span className='text-gray-300 font-mono'>SCORE METER</span>
                        <span className='text-red-400 font-bold font-mono'>{certificate.mark}%</span>
                      </div>
                      <div className='w-full bg-gray-800 rounded-full h-3 border border-gray-700 overflow-hidden'>
                        <motion.div 
                          className='h-3 rounded-full bg-gradient-to-r from-red-500 to-red-600 relative overflow-hidden'
                          initial={{ width: 0 }}
                          whileInView={{ width: `${certificate.mark}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                        >
                          <div className='absolute inset-0 bg-gradient-to-r from-transparent to-white/20 animate-pulse'></div>
                        </motion.div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Hover Effect - F1 Speed Lines */}
              <div className='absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'>
                <div className='absolute inset-0 bg-gradient-to-r from-transparent via-red-600/5 to-transparent animate-pulse'></div>
              </div>

        </motion.div>
          ))}
        </motion.div>

        {/* F1 Style Button */}
        <motion.div 
          className='flex justify-center'
          variants={itemVariants}
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='group relative px-12 py-4 bg-transparent border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all duration-500 hover:text-white'
          >
            <span className='relative z-10'>MORE CERTIFICATES</span>
            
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
    </div>
  )
}

export default CertificateCom