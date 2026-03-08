import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import Navbar from '../components/Navbar';

const ProjectsCom    = lazy(() => import('../components/ProjectsCom'));
const AboutCom       = lazy(() => import('../components/AboutCom'));
const TechStackCom   = lazy(() => import('../components/TechStackCom'));
const CertificateCom = lazy(() => import('../components/CertificateCom'));
const ContactCom     = lazy(() => import('../components/ContactCom'));

const SectionFallback = () => (
  <div className="w-full py-16 flex items-center justify-center">
    <div className="w-5 h-5 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
  </div>
);

/* ── LOADING SCREEN ─────────────────────────────── */
const LoadingScreen = () => (
  <motion.div
    className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    style={{ background: '#000' }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.6, ease: 'easeInOut' }}
  >
    {/* Animated grid */}
    <div className="absolute inset-0"
      style={{
        backgroundImage: 'linear-gradient(rgba(220,38,38,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(220,38,38,0.07) 1px,transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    />
    {/* Center burst */}
    <motion.div
      className="absolute w-[600px] h-[600px] rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(180,0,0,0.2) 0%, transparent 70%)' }}
      animate={{ scale: [0.8, 1.2, 0.8] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
    />

    <div className="relative z-10 flex flex-col items-center gap-8">
      {/* Number reveal */}
      <div className="relative">
        <motion.div
          className="text-[120px] font-black leading-none select-none"
          style={{
            fontFamily: '"Audiowide", monospace',
            background: 'linear-gradient(135deg, #dc2626 0%, #ff6666 40%, #dc2626 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
          initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          33
        </motion.div>
        {/* Scan line over number */}
        <motion.div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.9, duration: 0.3 }}
        >
          <motion.div
            className="w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"
            initial={{ y: -10 }}
            animate={{ y: 140 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        </motion.div>
      </div>

      {/* Loading bar */}
      <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(to right, #7f1d1d, #dc2626, #f87171)' }}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        />
      </div>
      <motion.p
        className="font-mono text-xs tracking-[0.5em] text-red-600/60 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Nivas Malligesan
      </motion.p>
    </div>
  </motion.div>
);

/* ── CURSOR GLOW ─────────────────────────────── */
const CursorGlow = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const move = (e) => { mouseX.set(e.clientX); mouseY.set(e.clientY); };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <motion.div
      className="fixed pointer-events-none z-[200] hidden lg:block"
      style={{
        width: 400, height: 400,
        x: springX, y: springY,
        translateX: '-50%', translateY: '-50%',
        background: 'radial-gradient(circle, rgba(220,38,38,0.06) 0%, transparent 65%)',
        borderRadius: '50%',
      }}
    />
  );
};

/* ── ANIMATED COUNTER ────────────────────────── */
const Counter = ({ to, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = () => {
          start += Math.ceil(to / 40);
          if (start >= to) { setCount(to); return; }
          setCount(start);
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ── TYPING TEXT ─────────────────────────────── */
const TypingText = ({ words }) => {
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIdx < current.length) setCharIdx(c => c + 1);
        else setTimeout(() => setDeleting(true), 1400);
      } else {
        if (charIdx > 0) setCharIdx(c => c - 1);
        else { setDeleting(false); setWordIdx(w => (w + 1) % words.length); }
      }
    }, deleting ? 40 : 65);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words]);

  return (
    <span className="text-red-400">
      {words[wordIdx].slice(0, charIdx)}
      <span className="animate-pulse">|</span>
    </span>
  );
};

/* ── HERO SECTION ────────────────────────────── */
const HeroSection = () => {
  const navigate = (path) => window.location.href = path;
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const techTags = ['Java', 'Spring Boot', 'React.js', 'MySQL', 'HTML5', 'CSS3', 'Tailwind'];

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background: big ghosted "33" */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <div
          className="font-black leading-none"
          style={{
            fontFamily: '"Audiowide", monospace',
            fontSize: 'clamp(300px, 55vw, 700px)',
            background: 'linear-gradient(180deg, rgba(180,0,0,0.13) 0%, rgba(100,0,0,0.04) 60%, transparent 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.06em',
          }}
        >
          33
        </div>
      </motion.div>

      {/* Red vertical accent line — left */}
      <motion.div
        className="absolute left-8 lg:left-16 top-1/2 -translate-y-1/2 hidden lg:block"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: '55vh', opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
      >
        <div className="w-px h-full" style={{ background: 'linear-gradient(to bottom, transparent, #dc2626, transparent)' }} />
        <motion.div
          className="absolute top-0 w-px h-8 bg-red-500"
          animate={{ y: ['0%', '100%', '0%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ filter: 'blur(1px)' }}
        />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">

          {/* LEFT TEXT BLOCK */}
          <div>
            {/* Team badge */}
            <motion.div
              className="inline-flex items-center gap-2 mb-6"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span className="font-mono text-xs tracking-[0.3em] text-red-500/80 uppercase">
                Luisant Racing · AI & Data Science · BIT
              </span>
            </motion.div>

            {/* Name */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.h1
                className="font-black leading-[0.9] tracking-tighter mb-1"
                style={{
                  fontFamily: '"Audiowide", cursive',
                  fontSize: 'clamp(52px, 9vw, 110px)',
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <span style={{
                  background: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>
                  NIVAS
                </span>
              </motion.h1>
              <motion.h1
                className="font-black leading-[0.9] tracking-tighter"
                style={{
                  fontFamily: '"Audiowide", cursive',
                  fontSize: 'clamp(52px, 9vw, 110px)',
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <span style={{
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 40%, #991b1b 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>
                  MALLIGESAN
                </span>
              </motion.h1>
            </motion.div>

            {/* Role typing */}
            <motion.div
              className="mb-8 font-mono text-lg sm:text-xl tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <TypingText words={[
                'Full-Stack Developer',
                'Java · Spring Boot',
                'React.js Engineer',
                'AI & DS Student',
              ]} />
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mb-10"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              Building production-grade full-stack applications with{' '}
              <span className="text-red-400 font-medium">Java Spring Boot</span>,{' '}
              <span className="text-red-400 font-medium">React.js</span> & MySQL.
              Currently pursuing B.Tech AI & DS at BIT — <span className="text-white/70">CGPA 8.15</span>.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              className="flex flex-wrap gap-4 mb-10"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              {/* Primary */}
              <motion.a
                href="/projects"
                className="relative group inline-flex items-center gap-3 px-8 py-4 rounded-xl font-mono font-bold text-sm tracking-widest text-white overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
                  boxShadow: '0 4px 30px rgba(220,38,38,0.35)',
                }}
                whileHover={{ scale: 1.03, boxShadow: '0 8px 40px rgba(220,38,38,0.55)' }}
                whileTap={{ scale: 0.97 }}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                  initial={{ x: '-150%' }}
                  whileHover={{ x: '200%' }}
                  transition={{ duration: 0.45 }}
                />
                <svg className="w-4 h-4 relative" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <span className="relative">View Projects</span>
              </motion.a>

              {/* Secondary */}
              <motion.a
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-mono font-bold text-sm tracking-widest"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(220,38,38,0.3)',
                  color: '#fca5a5',
                }}
                whileHover={{
                  scale: 1.03,
                  background: 'rgba(220,38,38,0.07)',
                  borderColor: 'rgba(220,38,38,0.6)',
                }}
                whileTap={{ scale: 0.97 }}
              >
                Recruit Me
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>

            {/* Tech tags */}
            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              {techTags.map((tag, i) => (
                <motion.span
                  key={tag}
                  className="font-mono text-[11px] tracking-widest text-white/35 px-3 py-1.5 rounded-full"
                  style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1 + i * 0.05 }}
                  whileHover={{ color: '#f87171', borderColor: 'rgba(220,38,38,0.4)', background: 'rgba(220,38,38,0.06)' }}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: STATS CARD */}
          <motion.div
            className="hidden lg:flex flex-col gap-4 min-w-[200px]"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: 'easeOut' }}
          >
            {/* Driver number card */}
            <div
              className="relative rounded-2xl p-6 text-center overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(220,38,38,0.12) 0%, rgba(0,0,0,0.6) 100%)',
                border: '1px solid rgba(220,38,38,0.25)',
                boxShadow: '0 0 40px rgba(220,38,38,0.1)',
              }}
            >
              <div className="font-mono text-[10px] tracking-[0.3em] text-red-500/60 mb-1 uppercase">Driver No.</div>
              <div
                className="font-black leading-none"
                style={{
                  fontFamily: '"Audiowide", monospace',
                  fontSize: '72px',
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                33
              </div>
              {/* Glow */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-8 rounded-full opacity-40"
                style={{ background: '#dc2626', filter: 'blur(12px)' }}
              />
            </div>

            {/* Stats */}
            {[
              { label: 'PROJECTS', value: 5, suffix: '+', color: '#ef4444' },
              { label: 'CGPA',     value: 8, suffix: '.15', color: '#fbbf24' },
              { label: 'CODE HRS', value: 2, suffix: 'K+', color: '#34d399' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                className="rounded-xl p-4 text-center"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
                whileHover={{
                  background: 'rgba(220,38,38,0.05)',
                  borderColor: 'rgba(220,38,38,0.25)',
                  y: -2,
                }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className="font-black font-mono text-3xl leading-none mb-1"
                  style={{ color: s.color }}
                >
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="font-mono text-[9px] tracking-[0.3em] text-white/25 uppercase">{s.label}</div>
              </motion.div>
            ))}

            {/* Status */}
            <div
              className="rounded-xl p-3 flex items-center gap-3"
              style={{ background: 'rgba(52,211,153,0.05)', border: '1px solid rgba(52,211,153,0.15)' }}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"
                animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="font-mono text-[9px] tracking-widest text-emerald-400/70 uppercase">Available for hire</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">Scroll</span>
          <motion.div
            className="w-px h-10"
            style={{ background: 'linear-gradient(to bottom, rgba(220,38,38,0.6), transparent)' }}
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      {/* Bottom red line accent */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(220,38,38,0.3), transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      />
    </motion.section>
  );
};

/* ── MAIN HOME ───────────────────────────────── */
export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          className="relative overflow-x-hidden min-h-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ background: '#000' }}
        >
          <CursorGlow />

          {/* ── Fixed ambient background ── */}
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Top-left red ember */}
            <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full opacity-[0.18]"
              style={{ background: 'radial-gradient(circle, #b91c1c 0%, transparent 65%)' }}
            />
            {/* Bottom-right faint glow */}
            <div className="absolute -bottom-60 -right-60 w-[600px] h-[600px] rounded-full opacity-[0.08]"
              style={{ background: 'radial-gradient(circle, #dc2626 0%, transparent 70%)' }}
            />
            {/* Fine grid */}
            <div className="absolute inset-0 opacity-[0.022]"
              style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.6) 1px,transparent 1px)',
                backgroundSize: '80px 80px',
              }}
            />
            {/* Horizontal speed streaks */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-px"
                style={{
                  background: 'linear-gradient(to right, transparent, rgba(220,38,38,0.12), transparent)',
                  width: '50%',
                  top: `${12 + i * 18}%`,
                }}
                animate={{ x: ['-55%', '210%'] }}
                transition={{
                  duration: 6 + i * 1.5,
                  delay: i * 1.8,
                  repeat: Infinity,
                  ease: 'linear',
                  repeatDelay: 4,
                }}
              />
            ))}
            {/* Right vertical accent */}
            <div className="absolute top-0 right-24 w-px h-full opacity-[0.06]"
              style={{ background: 'linear-gradient(to bottom, transparent, #dc2626 30%, #dc2626 70%, transparent)' }}
            />
          </div>

          {/* Navbar */}
          <div className="absolute top-0 left-0 right-0 z-50">
            <Navbar />
          </div>

          {/* Hero — full viewport */}
          <div className="relative z-10">
            <HeroSection />
          </div>

          {/* Section divider */}
          <div className="relative z-10 flex items-center px-8 lg:px-20 py-2">
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(220,38,38,0.25), transparent)' }} />
            <div className="mx-4 flex items-center gap-2">
              <div className="w-1 h-1 bg-red-600 rotate-45" />
              <div className="w-8 h-px bg-red-600/40" />
              <div className="w-1 h-1 bg-red-600 rotate-45" />
            </div>
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, rgba(220,38,38,0.25), transparent)' }} />
          </div>

          {/* Below-fold sections */}
          <div className="relative z-10">
            <Suspense fallback={<SectionFallback />}><ProjectsCom /></Suspense>
          </div>
          <div className="relative z-10">
            <Suspense fallback={<SectionFallback />}><AboutCom /></Suspense>
          </div>
          <div className="relative z-10">
            <Suspense fallback={<SectionFallback />}><TechStackCom /></Suspense>
          </div>
          <div className="relative z-10">
            <Suspense fallback={<SectionFallback />}><CertificateCom /></Suspense>
          </div>
          <div className="relative z-10">
            <Suspense fallback={<SectionFallback />}><ContactCom /></Suspense>
          </div>
        </motion.div>
      )}
    </>
  );
}