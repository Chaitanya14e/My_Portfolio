import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const AUTO_INTERVAL_MS = 7000;

export default function ProjectsSection({ featured = [], onSelectProject }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const dragStartX = useRef(null);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const total = featured.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;

  const goTo = useCallback(
    (idx) => {
      if (total === 0) return;
      setActiveIndex(((idx % total) + total) % total);
      setProgress(0);
    },
    [total]
  );

  // Auto-switch every 7s with progress bar; pause on hover
  useEffect(() => {
    if (reducedMotion || paused || total <= 1) return;
    const tickMs = 60;
    const step = (tickMs / AUTO_INTERVAL_MS) * 100;
    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveIndex((cur) => (cur + 1) % total);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);
    return () => clearInterval(id);
  }, [paused, reducedMotion, total]);

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 55) {
      goTo(dx < 0 ? safeIndex + 1 : safeIndex - 1);
    }
  };

  if (total === 0) return null;

  return (
    <section
      id="projects"
      aria-labelledby="featured-title"
      className="relative overflow-hidden border-b border-slate-800/60 py-16 sm:py-24"
    >
      {/* Faint moving dotted floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 overflow-hidden opacity-40 [mask-image:linear-gradient(to_top,black,transparent)]">
        <div className="about-dotted-floor h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2
            id="featured-title"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50"
          >
            Featured projects
          </h2>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-slate-400">
              {safeIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label="Previous project"
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-slate-800 bg-[#0D121C] text-slate-200 transition-colors hover:border-[#ffb454]"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label="Next project"
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-slate-800 bg-[#0D121C] text-slate-200 transition-colors hover:border-[#ffb454]"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Stacked 3D Windows */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative mx-auto min-h-[430px] sm:min-h-[370px] w-full select-none"
          style={{ perspective: '1300px' }}
        >
          {featured.map((project, idx) => {
            const offset = (idx - safeIndex + total) % total;
            const isFront = offset === 0;

            // Back windows angled & offset right in 3D depth
            const tx = offset === 0 ? 0 : offset === 1 ? 52 : 98;
            const ty = offset === 0 ? 0 : offset === 1 ? -14 : -26;
            const scale = offset === 0 ? 1 : offset === 1 ? 0.94 : 0.88;
            const rotY = offset === 0 ? 0 : offset === 1 ? -4 : -7;
            const opacity = offset === 0 ? 1 : offset === 1 ? 0.65 : 0.38;
            const zIndex = offset === 0 ? 30 : offset === 1 ? 20 : 10;

            return (
              <div
                key={project.repoName}
                onClick={() => {
                  if (!isFront) goTo(idx);
                }}
                style={{
                  zIndex,
                  opacity,
                  transform: reducedMotion
                    ? `translate3d(${tx * 0.4}px, ${ty * 0.4}px, 0) scale(${scale})`
                    : `translate3d(${tx}px, ${ty}px, 0) scale(${scale}) rotateY(${rotY}deg)`,
                  transition:
                    'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, border-color 250ms ease',
                }}
                className={`absolute inset-x-0 top-0 mx-auto w-full lg:w-[92%] lg:mx-0 overflow-hidden rounded-2xl border bg-[#0B1019]/95 shadow-[0_28px_70px_rgba(0,0,0,0.62)] ${
                  isFront
                    ? 'border-[#ffb454]/55'
                    : 'cursor-pointer border-slate-800 hover:border-slate-600'
                }`}
              >
                {/* Window Bar */}
                <div className="flex items-center gap-2 border-b border-slate-800/80 bg-[#101726] px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffb454]" />
                  <span className="truncate font-mono text-xs text-slate-300">
                    {project.curatedTitle}
                  </span>
                </div>

                {/* Window Body */}
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Left: Text revealed line by line */}
                  <div className="flex flex-col justify-between gap-4 p-5 sm:p-7 md:col-span-6">
                    <div className="space-y-2.5">
                      <motion.p
                        key={`${project.repoName}-cat-${isFront}`}
                        initial={reducedMotion || !isFront ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.05 }}
                        className="font-mono text-[11px] uppercase tracking-wider text-[#ffb454]"
                      >
                        {project.category}
                      </motion.p>

                      <motion.h3
                        key={`${project.repoName}-title-${isFront}`}
                        initial={reducedMotion || !isFront ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.12 }}
                        className="text-xl sm:text-2xl font-bold tracking-tight text-slate-50"
                      >
                        {project.curatedTitle}
                      </motion.h3>

                      <motion.p
                        key={`${project.repoName}-tag-${isFront}`}
                        initial={reducedMotion || !isFront ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.2 }}
                        className="text-sm text-slate-300 leading-relaxed"
                      >
                        {project.tagline}
                      </motion.p>

                      {project.architectureHighlights?.length > 0 && (
                        <motion.ul
                          key={`${project.repoName}-hl-${isFront}`}
                          initial={reducedMotion || !isFront ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: 0.28 }}
                          className="space-y-1 text-xs text-slate-400"
                        >
                          {project.architectureHighlights.slice(0, 2).map((h) => (
                            <li key={h}>• {h}</li>
                          ))}
                        </motion.ul>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {(project.techStack || []).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-slate-800 bg-[#080B11] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject?.(project);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#ffb454] px-4 py-2 text-xs sm:text-sm font-semibold text-[#080B11] transition-colors hover:bg-amber-300"
                      >
                        Read case study
                      </button>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#080B11] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 transition-colors hover:border-slate-500"
                        >
                          <span>Repository</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Animated Cloudinary Project Image */}
                  <div className="relative flex items-center justify-center border-t border-slate-800/80 bg-[#080B11] p-4 md:col-span-6 md:border-l md:border-t-0">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800/90 shadow-lg">
                      {project.imageUrl ? (
                        <img
                          src={project.imageUrl}
                          alt={project.curatedTitle}
                          loading="lazy"
                          className={`h-full w-full object-cover transition-transform duration-700 ${
                            isFront && !reducedMotion ? 'scale-[1.02]' : 'scale-100'
                          }`}
                        />
                      ) : (
                        <div className="grid h-full w-full place-items-center font-mono text-xs text-slate-500">
                          {project.curatedTitle}
                        </div>
                      )}
                      {isFront && !reducedMotion && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent animate-card-sweep"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Auto-switch progress bar */}
        <div className="mx-auto mt-6 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full bg-[#ffb454] transition-all duration-75"
            style={{ width: `${reducedMotion ? 100 : progress}%` }}
          />
        </div>
      </div>
    </section>
  );
}
