import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText, MapPin, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import heroVisual from '../assets/hero-ai-visual.jpg';

export default function HeroSection({
  profile,
  githubStats,
  projectsCount,
  onOpenResume,
  onOpenChat,
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 160,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const highlights = [
    { label: 'CGPA (4th Sem)', value: '8.72' },
    { label: 'Internships', value: '2' },
    { label: 'Contributions', value: `${githubStats?.totalContributions ?? 140}+` },
    { label: 'Projects', value: `${projectsCount || 13}` },
  ];

  return (
    <section
      id="hero"
      className="portfolio-page relative min-h-screen flex flex-col justify-center pt-24 pb-16 border-b border-slate-800/60 overflow-hidden"
    >
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial intro */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111622]/90 border border-slate-800 text-xs font-mono text-slate-300"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{profile?.availability || 'Open to Backend AI & Full-Stack Roles'}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="space-y-3"
            >
              <p className="text-sm font-mono uppercase tracking-[0.24em] text-[#E2A856]">
                {profile?.name || 'Chaitanya Arora'} · {profile?.roleHeadline || 'Backend AI Engineer'}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-50 leading-[1.06]">
                Building <span className="text-[#E2A856]">grounded AI</span> &amp; resilient backend systems.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl"
            >
              I build RAG agents, APIs, and full-stack applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.a
                whileHover={{ y: -2, boxShadow: '0 10px 30px rgba(226,168,86,0.28)' }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E2A856] hover:bg-[#ebb76d] text-[#080B11] font-semibold text-sm transition-colors"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111622] hover:bg-[#171E2E] border border-slate-700/80 text-slate-100 font-medium text-sm transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#E2A856]" />
                Ask Portfolio AI
              </motion.button>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-slate-100 text-sm transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-slate-400" />
                Resume
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-400 font-mono"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E2A856]" />
                {profile?.location || 'New Delhi, India'}
              </span>
              <a
                href={profile?.contact?.github || 'https://github.com/Chaitanya14e'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-100 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
              <a
                href={profile?.contact?.linkedin || 'https://www.linkedin.com/in/chaitanya-arora-rs/'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-100 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                LinkedIn
              </a>
            </motion.div>
          </motion.div>

          {/* Right Dot-to-Laptop Visual (160 dots converging over ~6s) */}
          <DotLaptopVisual
            cardRef={cardRef}
            handleMouseMove={handleMouseMove}
            handleMouseLeave={handleMouseLeave}
            rotateX={rotateX}
            rotateY={rotateY}
            highlights={highlights}
          />
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 hover:text-[#E2A856] transition-colors mx-auto mt-10"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}

function DotLaptopVisual({ cardRef, handleMouseMove, handleMouseLeave, rotateX, rotateY, highlights }) {
  const canvasRef = useRef(null);
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 520;
    const H = 400;
    canvas.width = W;
    canvas.height = H;

    // Generate 160 target points along the laptop screen + base outline
    const targets = [];
    for (let i = 0; i < 45; i++) targets.push({ x: 40 + (i / 44) * 440, y: 24 }); // top bezel
    for (let i = 0; i < 45; i++) targets.push({ x: 40 + (i / 44) * 440, y: 332 }); // bottom bezel
    for (let i = 0; i < 28; i++) targets.push({ x: 40, y: 24 + (i / 27) * 308 }); // left bezel
    for (let i = 0; i < 28; i++) targets.push({ x: 480, y: 24 + (i / 27) * 308 }); // right bezel
    for (let i = 0; i < 24; i++) targets.push({ x: 20 + (i / 23) * 480, y: 356 }); // laptop base

    const particles = targets.map((t, idx) => ({
      sx: Math.random() * W,
      sy: Math.random() * H,
      tx: t.x,
      ty: t.y,
      r: idx % 3 === 0 ? 2.4 : 1.7,
      color: idx % 4 === 0 ? '#38BDF8' : idx % 5 === 0 ? '#E2A856' : '#10B981',
    }));

    const duration = 6000; // 6 seconds slow assembly
    const start = performance.now();
    let rafId = null;

    const draw = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      ctx.clearRect(0, 0, W, H);

      for (const p of particles) {
        const x = p.sx + (p.tx - p.sx) * ease;
        const y = p.sy + (p.ty - p.sy) * ease;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.45 + 0.55 * ease;
        ctx.fill();
      }

      if (t > 0.75 && !assembled) {
        setAssembled(true);
      }
      if (t < 1) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [assembled]);

  return (
    <div className="lg:col-span-6 relative">
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 z-20 h-full w-full transition-opacity duration-1000 ${
          assembled ? 'opacity-25' : 'opacity-100'
        }`}
      />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative transition-all duration-[1800ms] ${
          assembled ? 'opacity-100 scale-100' : 'opacity-20 scale-[0.97]'
        }`}
      >
        <div className="relative rounded-t-2xl border-2 border-slate-700/90 bg-[#0B0F17] p-2.5 sm:p-3 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
          <div className="mx-auto mb-2 h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
          <div className="relative rounded-xl overflow-hidden bg-[#080B11] aspect-[4/3]">
            <img
              src={heroVisual}
              decoding="async"
              fetchPriority="high"
              alt="Abstract neural data pipeline architecture"
              className="w-full h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B11] via-transparent to-transparent" />

            <div className="absolute bottom-3 inset-x-3 grid grid-cols-2 min-[480px]:grid-cols-4 gap-2">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#080B11]/85 backdrop-blur-md border border-slate-800/80 px-2.5 py-2 text-center"
                >
                  <div className="text-sm sm:text-base font-bold font-mono text-slate-50">
                    {item.value}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto h-3 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-slate-700 to-slate-800 shadow-lg" />
        <div className="mx-auto h-1 w-20 rounded-b-md bg-slate-600" />
      </motion.div>
    </div>
  );
}
