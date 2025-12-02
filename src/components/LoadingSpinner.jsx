import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-red-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        {/* F1-inspired loading animation */}
        <motion.div
          className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full mx-auto mb-4"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-red-400 font-mono tracking-widest"
        >
          LOADING<span className="loading-dots"></span>
        </motion.p>
        <motion.div
          className="mt-4 w-32 h-1 bg-gray-800 rounded-full overflow-hidden mx-auto"
          initial={{ width: 0 }}
          animate={{ width: "8rem" }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-red-600 to-red-400"
            animate={{ x: [-100, 100] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoadingSpinner;