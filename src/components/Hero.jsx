import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { value: '05+', label: 'PROJECTS BUILT' },
    { value: '8.15', label: 'CGPA SCORE' },
    { value: '2K+', label: 'CODE HOURS' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat(prev => (prev + 1) % stats.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-2xl">
      {/* Outer glow halo */}
      <div
        className="absolute -inset-6 rounded-3xl opacity-30 blur-2xl pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(220,38,38,0.3) 0%, transparent 70%)' }}
      />

      {/* Main card — your original glassmorphism style, elevated */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, rgba(10,0,0,0.85) 0%, rgba(0,0,0,0.92) 50%, rgba(15,0,0,0.85) 100%)',
          border: '1px solid rgba(220,38,38,0.3)',
          boxShadow: '0 0 60px rgba(220,38,38,0.12), inset 0 1px 0 rgba(255,255,255,0.05)',
        }}
      >
        {/* Diagonal red accent slash — top right */}
        <div
          className="absolute top-0 right-0 w-40 h-40 pointer-events-none opacity-40"
          style={{
            background: 'linear-gradient(225deg, rgba(220,38,38,0.25) 0%, transparent 60%)',
          }}
        />
        {/* Bottom left subtle corner */}
        <div
          className="absolute bottom-0 left-0 w-32 h-32 pointer-events-none opacity-20"
          style={{
            background: 'linear-gradient(45deg, rgba(220,38,38,0.2) 0%, transparent 70%)',
          }}
        />

        {/* Corner accent brackets */}
        {[
          'top-0 left-0 border-t-2 border-l-2',
          'top-0 right-0 border-t-2 border-r-2',
          'bottom-0 left-0 border-b-2 border-l-2',
          'bottom-0 right-0 border-b-2 border-r-2',
        ].map((cls, i) => (
          <motion.div
            key={i}
            className={`absolute w-5 h-5 border-red-600/60 ${cls}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + i * 0.08, duration: 0.3 }}
          />
        ))}

        <div className="relative z-10 p-8 sm:p-12">

          {/* ── TOP ROW: team tag + number ── */}
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <div
              className="text-red-400 font-mono text-xs tracking-[0.2em] px-4 py-2 rounded-full relative overflow-hidden"
              style={{
                background: 'rgba(220,38,38,0.08)',
                border: '1px solid rgba(220,38,38,0.25)',
              }}
            >
              {/* Shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/10 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3 }}
              />
              <span className="relative">AI & Data Science · BIT</span>
            </div>

            <motion.div
              className="font-mono text-sm font-bold px-3 py-1 rounded-lg"
              style={{
                background: 'rgba(220,38,38,0.12)',
                border: '1px solid rgba(220,38,38,0.3)',
                color: '#f87171',
              }}
              whileHover={{ scale: 1.08, background: 'rgba(220,38,38,0.2)' }}
            >
              #33
            </motion.div>
          </motion.div>

          {/* ── DRIVER NAME ── */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            <h1
              className="text-4xl lg:text-5xl font-bold leading-tight tracking-tighter"
              style={{ fontFamily: '"Audiowide", cursive' }}
            >
              <span
                className="block"
                style={{
                  background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 40%, #cc3333 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Nivas
              </span>
              <span
                className="block"
                style={{
                  background: 'linear-gradient(135deg, #ff4444 0%, #cc0000 60%, #880000 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Malligesan
              </span>
            </h1>
            {/* Animated underline */}
            <motion.div
              className="mt-2 h-[2px] rounded-full"
              style={{ background: 'linear-gradient(to right, #dc2626, rgba(220,38,38,0.2), transparent)' }}
              initial={{ width: 0 }}
              animate={{ width: '75%' }}
              transition={{ duration: 0.9, delay: 1 }}
            />
          </motion.div>

          {/* ── TAGLINE BANNER ── */}
          <motion.div
            className="relative mb-8 overflow-hidden rounded-r-lg"
            style={{
              borderLeft: '3px solid #dc2626',
              background: 'linear-gradient(to right, rgba(220,38,38,0.08), transparent)',
            }}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            {/* Scanning light */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/10 to-transparent"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 4 }}
            />
            <p className="relative px-4 py-3 text-red-300 font-mono text-sm sm:text-base tracking-widest uppercase">
              Engineering Vision · Precision · Performance
            </p>
          </motion.div>

          {/* ── STATS ── */}
          <motion.div
            className="grid grid-cols-3 gap-3 mb-9"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="relative text-center p-3 rounded-xl overflow-hidden transition-all duration-400"
                style={{
                  background: index === currentStat
                    ? 'rgba(220,38,38,0.12)'
                    : 'rgba(255,255,255,0.02)',
                  border: index === currentStat
                    ? '1px solid rgba(220,38,38,0.45)'
                    : '1px solid rgba(255,255,255,0.06)',
                  boxShadow: index === currentStat ? '0 0 20px rgba(220,38,38,0.15)' : 'none',
                }}
                whileHover={{ scale: 1.04 }}
              >
                {index === currentStat && (
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    style={{ background: 'rgba(220,38,38,0.06)' }}
                    layoutId="statHighlight"
                    transition={{ duration: 0.35 }}
                  />
                )}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`val-${index}`}
                    className="text-2xl sm:text-3xl font-bold font-mono text-red-400 mb-1"
                    initial={{ opacity: 0.6, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {stat.value}
                  </motion.div>
                </AnimatePresence>
                <div className="text-white/50 text-[10px] font-mono tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* ── BUTTONS ── */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
          >
            {/* Primary — red */}
            <motion.button
              onClick={() => navigate('/projects')}
              className="flex-1 relative overflow-hidden px-8 py-4 text-white font-mono font-bold text-sm tracking-[0.2em] rounded-xl"
              style={{
                background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
                border: '1px solid rgba(220,38,38,0.5)',
                boxShadow: '0 4px 24px rgba(220,38,38,0.3)',
              }}
              whileHover={{ scale: 1.03, boxShadow: '0 6px 32px rgba(220,38,38,0.5)' }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Shine swipe */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                initial={{ x: '-150%' }}
                whileHover={{ x: '200%' }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10">▶ VIEW PROJECTS</span>
            </motion.button>

            {/* Secondary — outline */}
            <motion.button
              onClick={() => navigate('/about')}
              className="flex-1 px-8 py-4 font-mono font-bold text-sm tracking-[0.2em] rounded-xl relative overflow-hidden"
              style={{
                background: 'transparent',
                border: '1px solid rgba(220,38,38,0.35)',
                color: '#fca5a5',
              }}
              whileHover={{
                scale: 1.03,
                background: 'rgba(220,38,38,0.08)',
                borderColor: 'rgba(220,38,38,0.6)',
              }}
              whileTap={{ scale: 0.97 }}
            >
              ABOUT ME
            </motion.button>
          </motion.div>

          {/* ── Available status ── */}
          <motion.div
            className="mt-5 flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-green-400"
              animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-mono text-xs text-white/30 tracking-widest">
              AVAILABLE FOR HIRE · HOSUR, INDIA
            </span>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};

export default Hero;