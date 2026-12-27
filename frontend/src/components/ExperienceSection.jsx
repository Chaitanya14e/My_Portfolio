import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FileCheck2, Folder, FolderOpen } from 'lucide-react';

const summaries = {
  'flyrank-backend-ai-intern':
    'Built an embeddable lead-capture widget, grounded retrieval workflows, and LLM evaluations.',
  'robotic-sir-web-dev-mentor':
    'Mentored React developers, managed the website, and helped build a TypeScript CRM.',
};

const AUTO_INTERVAL_MS = 7000;

function getTimelineRange(exp) {
  const key = `${exp?.slug || ''} ${exp?.company || ''} ${exp?.period || ''}`.toLowerCase();
  if (key.includes('robotic') || key.includes('jan')) {
    return { leftPct: 0, widthPct: 66.6, color: '#4aa8ff' }; // Jan - Jun 2026
  }
  if (key.includes('flyrank') || key.includes('jul')) {
    return { leftPct: 66.6, widthPct: 33.4, color: '#ffb454' }; // Jul - Sep 2026
  }
  return { leftPct: 0, widthPct: 100, color: '#1fd8a0' };
}

export default function ExperienceSection({ experiences = [], loading, onPreviewDoc }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const windowRef = useRef(null);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const safeIndex = experiences.length > 0 ? activeIndex % experiences.length : 0;
  const activeExp = experiences[safeIndex];

  const selectRole = useCallback((idx) => {
    setActiveIndex(idx);
    setProgress(0);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || experiences.length <= 1) return;
    const tickMs = 60;
    const step = (tickMs / AUTO_INTERVAL_MS) * 100;
    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveIndex((cur) => (cur + 1) % experiences.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);
    return () => clearInterval(id);
  }, [paused, reducedMotion, experiences.length]);

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = windowRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 3.5, ry: nx * 4.5 });
  };

  const timeline = getTimelineRange(activeExp);

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-slate-800/60 py-16 sm:py-24"
    >
      {/* Faint moving dotted floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 overflow-hidden opacity-40 [mask-image:linear-gradient(to_top,black,transparent)]">
        <div className="about-dotted-floor h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-10">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-[#ffb454]">
            Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
            Internships &amp; mentorship
          </h2>
        </div>

        {loading && !experiences.length && (
          <p role="status" className="text-sm text-slate-400">
            Loading experience…
          </p>
        )}

        {activeExp && (
          <div
            ref={windowRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false);
              setTilt({ rx: 0, ry: 0 });
            }}
            onMouseMove={handleMouseMove}
            style={{
              transform: reducedMotion
                ? undefined
                : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 220ms ease-out',
            }}
            className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1019]/95 shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-md"
          >
            {/* Desktop Window Title Bar */}
            <div className="flex items-center gap-4 border-b border-slate-800/80 bg-[#101726] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <p className="truncate font-mono text-xs text-slate-400">
                Portfolio / Experience /{' '}
                <span className="text-slate-200">{activeExp.company}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Sidebar: Role Folders */}
              <div className="border-b border-slate-800/80 p-4 lg:col-span-4 lg:border-b-0 lg:border-r space-y-2.5">
                {experiences.map((exp, idx) => {
                  const isActive = idx === safeIndex;
                  const range = getTimelineRange(exp);
                  return (
                    <button
                      key={exp.slug || idx}
                      type="button"
                      onClick={() => selectRole(idx)}
                      className={`relative w-full cursor-pointer overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-colors ${
                        isActive
                          ? 'border-[#4aa8ff]/60 bg-[#0F1726] text-slate-50'
                          : 'border-slate-800/80 bg-[#090D16]/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {isActive ? (
                          <FolderOpen className="h-4 w-4 shrink-0" style={{ color: range.color }} />
                        ) : (
                          <Folder className="h-4 w-4 shrink-0 text-[#ffb454]/80" />
                        )}
                        <span className="truncate text-sm font-semibold">{exp.company}</span>
                      </div>
                      <p className="mt-1 pl-6 font-mono text-[11px] text-slate-400">
                        {exp.period}
                      </p>
                      <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full transition-all duration-75"
                          style={{
                            width: isActive ? `${reducedMotion ? 100 : progress}%` : '0%',
                            backgroundColor: range.color,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Content Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 min-h-[300px]">
                <div style={{ perspective: '1000px' }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeExp.slug || safeIndex}
                      initial={
                        reducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, rotateY: 14, z: -40, x: 18 }
                      }
                      animate={{ opacity: 1, rotateY: 0, z: 0, x: 0 }}
                      exit={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, rotateY: -12, z: -40, x: -18 }
                      }
                      transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-slate-400">{activeExp.workMode}</span>
                        <span style={{ color: timeline.color }}>{activeExp.durationLabel}</span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
                        {activeExp.role}
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                        {summaries[activeExp.slug] || activeExp.summary}
                      </p>

                      {activeExp.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {activeExp.technologies.map((tech, tIdx) => (
                            <motion.span
                              key={tech}
                              initial={reducedMotion ? undefined : { opacity: 0, rotateX: -90 }}
                              animate={{ opacity: 1, rotateX: 0 }}
                              transition={{
                                duration: reducedMotion ? 0 : 0.32,
                                delay: reducedMotion ? 0 : 0.08 + tIdx * 0.045,
                              }}
                              className="rounded-md border border-slate-700/80 bg-[#080B11] px-2.5 py-1 font-mono text-xs text-slate-200"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      )}

                      {activeExp.documents?.length > 0 && (
                        <div className="space-y-2.5 pt-2">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                            Verified Credentials
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {activeExp.documents.map((doc, dIdx) => (
                              <div key={dIdx} className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onPreviewDoc({
                                      title: doc.title,
                                      subtitle: `${activeExp.company} · ${activeExp.role}`,
                                      previewUrl: doc.previewUrl,
                                      cloudinaryUrl: doc.cloudinaryUrl,
                                      verifyUrl: doc.verifyUrl,
                                      credentialId: doc.credentialId,
                                    })
                                  }
                                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#ffb454]/35 bg-[#ffb454]/10 px-3 py-1.5 text-xs font-medium text-[#ffb454] transition-colors hover:bg-[#ffb454]/20"
                                >
                                  <FileCheck2 className="h-3.5 w-3.5" />
                                  {doc.kind === 'recommendation'
                                    ? 'Recommendation Letter'
                                    : doc.kind === 'offer_letter'
                                    ? 'Offer Letter'
                                    : 'Completion Certificate'}
                                </button>
                                {doc.verifyUrl && (
                                  <a
                                    href={doc.verifyUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    title="Verify credential externally"
                                    className="rounded-lg border border-slate-800 p-1.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100"
                                  >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Jan - Sep 2026 Timeline Bar */}
                <div className="mt-8 pt-4">
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                    <div
                      className="absolute top-0 bottom-0 rounded-full transition-all duration-500"
                      style={{
                        left: `${timeline.leftPct}%`,
                        width: `${timeline.widthPct}%`,
                        backgroundColor: timeline.color,
                      }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                    <span>Jan 2026</span>
                    <span>Jul 2026</span>
                    <span>Sep 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
