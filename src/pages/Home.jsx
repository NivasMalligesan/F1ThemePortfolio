import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Model3d from "../components/Model3d";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ProjectsCom from "../components/ProjectsCom";
import TechStackCom from "../components/TechStackCom";
import CertificateCom from "../components/CertificateCom";
import AboutCom from "../components/AboutCom";
import ContactCom from "../components/ContactCom";

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-red-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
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
      </motion.div>
    </div>
  );
};

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [modelReady, setModelReady] = useState(false);

  // Remove minimum loading time - load as fast as possible
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500); // Very short loading time

    return () => clearTimeout(timer);
  }, []);

  const handleModelReady = () => {
    setModelReady(true);
  };

  // If still loading after 3 seconds, force show content
  useEffect(() => {
    const forceLoadTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(forceLoadTimer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingSpinner key="loader" />}
      </AnimatePresence>

      {!isLoading && (
        <div className="flex flex-col relative overflow-x-hidden min-h-screen bg-black"
          style={{
            background: "radial-gradient(ellipse at top left, #770000 0%, #000000 40%, #000000 100%)",
          }}
        >
          {/* Premium Navigation */}
          <div className="absolute top-0 left-0 right-0 z-50">
            <Navbar />
          </div>

          {/* Main Racing Layout */}
          <div className="flex flex-col lg:flex-row w-full min-h-screen pt-10">
            
            {/* 3D Model Section - Make it non-blocking */}
            <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen relative flex items-center justify-center">
              {/* Background Racing Number 33 */}
              <h1
                className="text-[25rem] lg:text-[35rem] font-black text-red-500/10 leading-none absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
                style={{
                  fontFamily: '"Audiowide", monospace',
                  WebkitTextStroke: "2px rgba(255,0,0,0.2)",
                  letterSpacing: "-0.1em",
                }}
              >
                33
              </h1>
              
              {/* 3D Model Container - Remove blocking animations */}
              <div className="w-full h-full z-10 flex items-center justify-center">
                <Model3d onLoad={handleModelReady} />
              </div>
            </div>

            {/* Hero Section - Remove blocking animations */}
            <div className="w-full lg:w-1/2 mt-15 sm:mt-0 h-[50vh] lg:h-screen flex items-center justify-center lg:justify-center p-4 lg:p-10 lg:ml-10">
              <Hero />
            </div>
          </div>

          {/* Other sections - Remove motion wrappers that might cause issues */}
          <div className="w-full mt-32 sm:mt-0">
            <ProjectsCom />
          </div>

          <div className="w-full">
            <AboutCom />
          </div>

          <div className="w-full">
            <TechStackCom />
          </div>

          <div className="w-full">
            <CertificateCom />
          </div>

          <div className="w-full">
            <ContactCom />
          </div>
        </div>
      )}
    </>
  );
}