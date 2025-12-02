import React, { useState } from 'react';
import { motion, scale } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const navigate = useNavigate();

  const contactMethods = [
    {
      platform: 'LinkedIn',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      link: 'https://www.linkedin.com/in/nivas-malligesan/',
      description: 'Professional networking and career updates',
      handle: '/in/nivas-malligesan'
    },
    {
      platform: 'Email',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      ),
      link: 'mailto:nivasmalligesan23@gmail.com',
      description: 'Direct communication for projects and inquiries',
      handle: 'nivasmalligesan23@gmail.com'
    },
    {
      platform: 'GitHub',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      link: 'https://github.com/NivasMalligesan',
      description: 'Open-source projects and code repositories',
      handle: '/nivas-malligesan'
    },
    {
      platform: 'LeetCode',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a1.14 1.14 0 0 0-.015 1.535l3.94 4.177a1.14 1.14 0 0 0 1.614.016l5.15-5.513a1.14 1.14 0 0 0 0-1.598l-5.15-5.513a1.14 1.14 0 0 0-.807-.338H3.767a1.14 1.14 0 0 0-.807.338L.438 6.226a1.14 1.14 0 0 0 0 1.598l5.15 5.513a1.14 1.14 0 0 0 .807.338h3.767a1.14 1.14 0 0 0 .807-.338l5.15-5.513a1.14 1.14 0 0 0 0-1.598l-5.15-5.513A1.14 1.14 0 0 0 13.483 0z"/>
        </svg>
      ),
      link: 'https://leetcode.com/u/NivasMR/',
      description: 'Algorithm challenges and problem-solving',
      handle: '/nivas_malligesan'
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Message sent successfully! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      scale:1,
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
          className="text-6xl md:text-9xl font-future font-bold text-white relative mb-4"
                  initial={{ scale: 1 , y : 50 }}
          whileInView={{ scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "backOut" }}
        >
          <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
            CONTACT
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
          LET'S BUILD SOMETHING AMAZING TOGETHER
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-lg text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed"
        >
          Ready to bring your ideas to life? Whether you have a project in mind, want to collaborate, 
          or just want to connect, I'm always excited to discuss new opportunities and innovative solutions.
        </motion.p>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-12">
        {/* Contact Information */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.h2 
            className="text-4xl font-future text-white mb-8"
            variants={itemVariants}
          >
            GET IN TOUCH
          </motion.h2>

          <motion.p 
            className="text-gray-300 text-lg mb-8 leading-relaxed"
            variants={itemVariants}
          >
            I'm currently available for freelance work, full-time opportunities, and exciting collaborations. 
            Let's discuss how we can work together to create something extraordinary.
          </motion.p>

          {/* Contact Methods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.platform}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                whileHover={{ 
                  y: -5,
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

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-3">
                    <motion.div 
                      className="text-red-400 group-hover:text-red-300 transition-colors duration-300"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      {method.icon}
                    </motion.div>
                    <h3 className="text-xl font-future font-bold text-white group-hover:text-red-400 transition-colors duration-300">
                      {method.platform}
                    </h3>
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                    {method.description}
                  </p>
                  
                  <p className="text-red-400 font-mono text-sm tracking-wide">
                    {method.handle}
                  </p>
                </div>

                {/* Hover Speed Lines */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/5 to-transparent animate-pulse"></div>
                </div>

              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.a>
            ))}
          </div>

          {/* Response Time Info */}
          <motion.div 
            className="mt-8 p-6 bg-gradient-to-br from-red-600/10 to-red-600/5 border border-red-600/30 rounded-2xl backdrop-blur-sm"
            variants={itemVariants}
          >
            <div className="flex items-center gap-3 mb-3">
              <motion.div 
                className="w-3 h-3 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <h4 className="text-white font-future text-lg">Response Time</h4>
            </div>
            <p className="text-gray-300 text-sm">
              I typically respond to emails within 24 hours. For urgent matters, feel free to connect with me on LinkedIn for a quicker response.
            </p>
          </motion.div>
        </motion.div>

     
      </div>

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
          <span className="relative z-10">VIEW MY PROJECTS</span>
          <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
        </motion.button>
      </motion.div>

      {/* Floating Contact Elements */}
      <motion.div 
        className="absolute bottom-10 left-10 opacity-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <div className="text-red-400 font-mono text-xs tracking-widest bg-red-500/10 px-3 py-1 rounded-full border border-red-500/30">
          LET'S CONNECT
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;