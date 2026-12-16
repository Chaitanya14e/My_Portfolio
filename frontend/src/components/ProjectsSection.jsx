import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const controlClass = 'grid size-11 place-items-center rounded-full border border-slate-800 bg-[#0D121C] text-slate-200 cursor-pointer hover:border-[#E2A856] aria-disabled:cursor-default aria-disabled:opacity-40';

export default function ProjectsSection({ featured, projectCount, onSelectProject }) {
  const panelRef = useRef(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);

  const moveTo = useCallback((position) => {
    progressRef.current = position;
    setProgress(position);
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    const desktopPointer = window.matchMedia('(min-width: 48rem) and (hover: hover) and (pointer: fine)');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function handleWheel(event) {
      if (!desktopPointer.matches || reducedMotion.matches || !event.cancelable ||
        event.ctrlKey || event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? panel.clientWidth
        : 1;
      const travel = panel.clientWidth + 16;
      const delta = (event.deltaY * unit * 1.5) / travel;
      const next = Math.max(0, Math.min(1, progressRef.current + delta));
      if (next === progressRef.current) return;
      event.preventDefault();
      moveTo(next);
    }

    panel.addEventListener('wheel', handleWheel, { passive: false });
    return () => panel.removeEventListener('wheel', handleWheel);
  }, [moveTo]);

  return (
    <section id="projects" aria-labelledby="featured-title" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-7">
          <h2 id="featured-title" className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Featured projects
          </h2>
          <div className="featured-controls hidden items-center gap-2">
            <button type="button" onClick={() => moveTo(0)} aria-disabled={progress === 0} aria-label="Show featured project cards" className={controlClass}>
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" onClick={() => moveTo(1)} aria-disabled={progress === 1} aria-label="Show more projects" className={controlClass}>
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div
          ref={panelRef}
          className="featured-projects grid gap-4 overflow-clip"
          style={{ '--featured-progress': progress }}
          data-at-start={progress === 0}
          data-at-end={progress === 1}
        >
          <div className="featured-project-row grid gap-4">
            {featured.map((project) => (
              <article key={project.repoName} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-800 bg-[#0D121C] p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[#E2A856]">{project.category}</p>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-50">{project.curatedTitle}</h3>
                <p className="text-sm text-slate-300">{project.tagline}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="rounded-full border border-slate-800 bg-[#080B11] px-3 py-1 text-xs text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-sm">
                  <button type="button" onClick={() => onSelectProject(project)} className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 font-medium text-[#E2A856] hover:underline">
                    Read case study <ArrowRight className="size-4" />
                  </button>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-slate-300 hover:text-white">
                      Repository <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="featured-index-card flex min-w-0 flex-col justify-center rounded-2xl border border-slate-800 bg-[#0D121C] px-5 py-6 sm:px-9">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
              {projectCount >= 11 ? '11+ projects' : 'More projects'}
            </h3>
            <a href="#index" className="mt-2 inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-[#E2A856] hover:underline">
              See the project index <ArrowDown className="size-4" />
            </a>
          </div>
        </div>
        <p role="status" className="sr-only">
          {progress === 1 ? 'More projects' : progress === 0 ? 'Three featured projects' : ''}
        </p>
      </div>
    </section>
  );
}
