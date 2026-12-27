import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, User } from 'lucide-react';

const FALLBACK_EDUCATION = [
  {
    tab: 'University',
    institution: 'Amity University, Noida',
    degree: 'B.Tech in Computer Science & Engineering',
    period: '2024 – 2028',
    grade: '8.72/10 CGPA',
    highlights: ['Backend AI', 'Data Structures & Algorithms', 'System Design'],
  },
  {
    tab: 'Class XII',
    institution: 'Senior Secondary (CBSE)',
    degree: 'Class XII · Science (PCM)',
    period: '2023 – 2024',
    grade: '82.4%',
    highlights: ['Mathematics', 'Physics', 'Computer Science'],
  },
  {
    tab: 'Class X',
    institution: 'Secondary (CBSE)',
    degree: 'Class X',
    period: '2021 – 2022',
    grade: 'Completed',
    highlights: ['Strong Academic Foundation'],
  },
];

const TAB_LABELS = ['University', 'Class XII', 'Class X'];
const AUTO_INTERVAL_MS = 6000;

function parseScore(gradeText) {
  const str = String(gradeText || '');
  const cgpaMatch = str.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
  if (cgpaMatch) {
    const val = parseFloat(cgpaMatch[1]);
    const max = parseFloat(cgpaMatch[2]) || 10;
    return {
      ratio: Math.min(1, Math.max(0, val / max)),
      display: `${val}/${max}`,
    };
  }
  const pctMatch = str.match(/(\d+(?:\.\d+)?)\s*%/);
  if (pctMatch) {
    const val = parseFloat(pctMatch[1]);
    return {
      ratio: Math.min(1, Math.max(0, val / 100)),
      display: `${val}%`,
    };
  }
  const numMatch = str.match(/(\d+(?:\.\d+)?)/);
  if (numMatch) {
    const val = parseFloat(numMatch[1]);
    if (val <= 10) {
      return { ratio: val / 10, display: `${val}/10` };
    }
    if (val <= 100) {
      return { ratio: val / 100, display: `${val}%` };
    }
  }
  return { ratio: 0.8, display: str || '—' };
}

function ScoreRing({ grade, active, reducedMotion }) {
  const { ratio, display } = parseScore(grade);
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = active ? circ * (1 - ratio) : circ;

  return (
    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
      <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="rgba(51, 65, 85, 0.55)"
          strokeWidth="5"
        />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="#1fd8a0"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{
            transition: reducedMotion ? 'none' : 'stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </svg>
      <span className="absolute px-1 text-center font-mono text-[11px] font-bold text-slate-50 leading-tight">
        {display}
      </span>
    </div>
  );
}

export default function AboutEducationSection({ profile }) {
  const educationList = useMemo(() => {
    const raw = profile?.education || [];
    if (raw.length === 0) return FALLBACK_EDUCATION;
    return [0, 1, 2].map((idx) => {
      const item = raw[idx];
      if (!item) return FALLBACK_EDUCATION[idx];
      return {
        ...item,
        tab: TAB_LABELS[idx] || item.degree || `Stage ${idx + 1}`,
      };
    });
  }, [profile]);

  const achievements = profile?.achievements || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stackRef = useRef(null);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const selectCard = useCallback((idx) => {
    setActiveIndex(idx);
    setProgress(0);
  }, []);

  const handleCardClick = useCallback(
    (idx) => {
      if (idx === activeIndex) {
        selectCard((idx + 1) % educationList.length);
      } else {
        selectCard(idx);
      }
    },
    [activeIndex, educationList.length, selectCard]
  );

  // Auto-switch every 6s with smooth progress line; pause on hover or reduced motion
  useEffect(() => {
    if (reducedMotion || paused) return;

    const tickMs = 60;
    const step = (tickMs / AUTO_INTERVAL_MS) * 100;
    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveIndex((cur) => (cur + 1) % educationList.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => clearInterval(id);
  }, [paused, reducedMotion, educationList.length]);

  const handleStackMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = stackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 8, ry: nx * 10 });
  };

  const containerVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-800/60 py-16 sm:py-24"
    >
      {/* Faint moving dotted floor in perspective */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 overflow-hidden opacity-45 [mask-image:linear-gradient(to_top,black,transparent)]">
        <div className="about-dotted-floor h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Top Part: Left Intro + Tabs, Right 3D Education Card Stack */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#ffb454]"
            >
              <User className="h-3.5 w-3.5" />
              <span>ABOUT &amp; EDUCATION</span>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
                Backend AI &amp; <span className="text-[#ffb454]">computer science</span>
              </h2>
              <div className="h-1 w-16 rounded-full bg-[#1fd8a0]" />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base leading-relaxed text-slate-300"
            >
              I study computer science at Amity University, Noida, and build backend APIs and AI systems that retrieve and use source material.
            </motion.p>

            {/* Three Education Tabs with years & thin progress line */}
            <motion.div
              variants={itemVariants}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="grid grid-cols-3 gap-2 pt-2"
              role="tablist"
              aria-label="Education stages"
            >
              {educationList.map((edu, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={edu.tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectCard(idx)}
                    className={`relative cursor-pointer overflow-hidden rounded-xl border px-3 py-3 text-left transition-colors ${
                      isActive
                        ? 'border-[#1fd8a0]/60 bg-[#0D121C] text-slate-50'
                        : 'border-slate-800/80 bg-[#090D16]/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-semibold truncate">{edu.tab}</div>
                    <div className="mt-0.5 font-mono text-[10px] sm:text-[11px] text-slate-400 truncate">
                      {edu.period}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-[2px] bg-slate-800/80">
                      <div
                        className="h-full bg-[#1fd8a0] transition-all duration-75"
                        style={{
                          width: isActive ? `${reducedMotion ? 100 : progress}%` : '0%',
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </motion.div>
          </motion.div>

          {/* RIGHT: 3D Stack of 3 Clickable Education Cards */}
          <div
            ref={stackRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false);
              setTilt({ rx: 0, ry: 0 });
            }}
            onMouseMove={handleStackMouseMove}
            className="lg:col-span-6 relative mx-auto h-[310px] sm:h-[325px] w-full max-w-[500px]"
            style={{ perspective: '1200px' }}
          >
            {educationList.map((edu, idx) => {
              const offsetPos = (idx - activeIndex + educationList.length) % educationList.length;
              const isFront = offsetPos === 0;

              // Offset cards cleanly in 2D + scale/depth so 3D transforms never block clicks
              const translateX = offsetPos === 0 ? 0 : offsetPos === 1 ? 18 : 34;
              const translateY = offsetPos === 0 ? 0 : offsetPos === 1 ? -16 : -30;
              const scale = offsetPos === 0 ? 1 : offsetPos === 1 ? 0.94 : 0.88;
              const opacity = offsetPos === 0 ? 1 : offsetPos === 1 ? 0.62 : 0.38;
              const zIndex = offsetPos === 0 ? 30 : offsetPos === 1 ? 20 : 10;

              return (
                <motion.button
                  key={edu.tab}
                  type="button"
                  onClick={() => handleCardClick(idx)}
                  aria-label={
                    isFront
                      ? `${edu.tab}: ${edu.institution}. Click to show next education card.`
                      : `Bring ${edu.tab} education card to front`
                  }
                  animate={
                    isFront && !reducedMotion
                      ? { y: [translateY, translateY - 5, translateY] }
                      : { y: translateY }
                  }
                  transition={
                    isFront && !reducedMotion
                      ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.45 }
                  }
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate3d(${translateX}px, 0, 0) scale(${scale}) ${
                      isFront && !reducedMotion
                        ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                        : ''
                    }`,
                    transition:
                      'transform 350ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease, border-color 250ms ease',
                  }}
                  className={`absolute inset-x-0 bottom-0 flex min-h-[245px] sm:min-h-[255px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6 text-left shadow-[0_24px_60px_rgba(0,0,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1fd8a0] ${
                    isFront
                      ? 'border-[#1fd8a0]/55 bg-[#0E131D]/95'
                      : 'border-slate-800 bg-[#0B1019]/90 hover:border-slate-600'
                  }`}
                >
                  {/* Subtle light sweep on front card */}
                  {isFront && !reducedMotion && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent animate-card-sweep"
                    />
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div className="min-w-0 space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-[#080B11] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#ffb454]">
                        <GraduationCap className="h-3 w-3" />
                        <span>{edu.tab} · {edu.period}</span>
                      </span>
                      <h3 className="text-base sm:text-xl font-semibold text-slate-50 leading-snug">
                        {edu.institution}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300">{edu.degree}</p>
                    </div>

                    <ScoreRing grade={edu.grade} active={isFront} reducedMotion={reducedMotion} />
                  </div>

                  <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800/70">
                    <div className="flex flex-wrap gap-1.5">
                      {(edu.highlights || []).slice(0, 3).map((h, i) => (
                        <span
                          key={i}
                          className="rounded-md border border-slate-800 bg-[#080B11]/85 px-2.5 py-1 text-[11px] text-slate-300"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Key Achievements: Horizontal auto-scrolling strip pausing on hover */}
        {achievements.length > 0 && (
          <div className="mt-14 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ffb454]">
              <Award className="h-4 w-4" />
              <span>Key Achievements</span>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D121C]/70 py-3.5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div
                className={`flex w-max gap-4 px-4 ${
                  reducedMotion
                    ? 'flex-wrap w-full'
                    : 'animate-marquee-rtl hover:[animation-play-state:paused]'
                }`}
                style={{ animationDuration: '30s' }}
              >
                {(reducedMotion ? achievements : [...achievements, ...achievements]).map(
                  (item, i) => (
                    <div
                      key={i}
                      className="flex shrink-0 items-center gap-2.5 rounded-xl border border-slate-800 bg-[#080B11]/90 px-4 py-2 text-xs sm:text-sm text-slate-200"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1fd8a0]" />
                      <span className="whitespace-nowrap">{item}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
