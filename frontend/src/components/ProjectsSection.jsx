import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const controlClass = 'grid size-11 place-items-center rounded-full border border-slate-800 bg-[#0D121C] text-slate-200 enabled:cursor-pointer enabled:hover:border-[#E2A856] disabled:opacity-40';

export default function ProjectsSection({ featured, projectCount, onSelectProject }) {
  const cardRef = useRef(null);
  const lastWheelStep = useRef(-Infinity);
  const [slide, setSlide] = useState({ index: 0, direction: 0 });
  const reduceMotion = useReducedMotion();
  const finalSlide = featured.length;
  const project = featured[slide.index];

  function step(direction) {
    setSlide((current) => {
      const index = Math.min(finalSlide, Math.max(0, current.index + direction));
      return index === current.index ? current : { index, direction };
    });
  }

  useEffect(() => {
    const card = cardRef.current;
    const desktopPointer = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');

    function handleWheel(event) {
      if (!desktopPointer.matches || event.ctrlKey || event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const direction = Math.sign(event.deltaY);
      const next = slide.index + direction;
      if (next < 0 || next > finalSlide || !event.cancelable) return;

      event.preventDefault();
      const now = performance.now();
      if (now - lastWheelStep.current < 350) return;
      lastWheelStep.current = now;
      setSlide({ index: next, direction });
    }

    card.addEventListener('wheel', handleWheel, { passive: false });
    return () => card.removeEventListener('wheel', handleWheel);
  }, [slide.index, finalSlide]);

  return (
    <section id="projects" aria-labelledby="featured-title" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-7">
          <h2 id="featured-title" className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Featured projects
          </h2>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => step(-1)} disabled={slide.index === 0} aria-label="Previous project" className={controlClass}>
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" onClick={() => step(1)} disabled={slide.index === finalSlide} aria-label="Next project" className={controlClass}>
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div ref={cardRef} className="overflow-clip rounded-3xl border border-slate-800 bg-[#0D121C]">
          <motion.article
            key={slide.index}
            initial={reduceMotion || slide.direction === 0 ? false : { opacity: 0, x: -slide.direction * 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="flex min-h-72 flex-col justify-center gap-4 p-5 sm:min-h-64 sm:px-9 sm:py-7"
          >
            {project ? (
              <>
                <p className="font-mono text-xs uppercase tracking-wider text-[#E2A856]">{project.category}</p>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-4xl">{project.curatedTitle}</h3>
                <p className="text-sm text-slate-300 sm:text-base">{project.tagline}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="rounded-full border border-slate-800 bg-[#080B11] px-3 py-1 text-xs text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  <button type="button" onClick={() => onSelectProject(project)} className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 font-medium text-[#E2A856] hover:underline">
                    Read case study <ArrowRight className="size-4" />
                  </button>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-slate-300 hover:text-white">
                      Repository <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </>
            ) : (
              <>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                  {projectCount >= 11 ? '11+ projects' : 'More projects'}
                </h3>
                <a href="#index" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-[#E2A856] hover:underline">
                  See the project index <ArrowDown className="size-4" />
                </a>
              </>
            )}
          </motion.article>
        </div>
        <p role="status" className="sr-only">{project?.curatedTitle || 'More projects'}, {slide.index + 1} of {finalSlide + 1}</p>
      </div>
    </section>
  );
}
