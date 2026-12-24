import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const controlClass =
  'grid size-11 place-items-center rounded-full border border-slate-800 bg-[#0D121C] text-slate-200 cursor-pointer hover:border-[#E2A856] aria-disabled:cursor-default aria-disabled:opacity-40';

export default function ProjectsSection({ featured, projectCount, onSelectProject }) {
  const panelRef = useRef(null);
  const lastWheelRef = useRef(0);
  const totalSlides = featured.length + 1;
  const [activeIndex, setActiveIndex] = useState(0);

  const moveTo = useCallback(
    (nextIndex) => {
      setActiveIndex(Math.max(0, Math.min(totalSlides - 1, nextIndex)));
    },
    [totalSlides]
  );

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const desktopPointer = window.matchMedia('(min-width: 48rem) and (hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function handleWheel(event) {
      if (
        !desktopPointer.matches ||
        reducedMotion.matches ||
        !event.cancelable ||
        event.ctrlKey ||
        event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX)
      ) {
        return;
      }

      const direction = event.deltaY > 0 ? 1 : -1;
      const next = activeIndex + direction;
      if (next < 0 || next >= totalSlides) return;

      event.preventDefault();
      const now = Date.now();
      if (now - lastWheelRef.current < 450) return;
      lastWheelRef.current = now;
      moveTo(next);
    }

    panel.addEventListener('wheel', handleWheel, { passive: false });
    return () => panel.removeEventListener('wheel', handleWheel);
  }, [activeIndex, totalSlides, moveTo]);

  return (
    <section id="projects" aria-labelledby="featured-title" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-7">
          <h2 id="featured-title" className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Featured projects
          </h2>
          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-xs text-slate-400">
              {activeIndex + 1} / {totalSlides}
            </span>
            <button
              type="button"
              onClick={() => moveTo(activeIndex - 1)}
              aria-disabled={activeIndex === 0}
              aria-label="Previous featured project"
              className={controlClass}
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => moveTo(activeIndex + 1)}
              aria-disabled={activeIndex === totalSlides - 1}
              aria-label="Next featured project"
              className={controlClass}
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div ref={panelRef} className="overflow-hidden rounded-2xl">
          <div
            className="flex gap-4 transition-transform duration-700 ease-out"
            style={{ transform: `translate3d(calc(-${activeIndex} * (82% + 1rem)), 0, 0)` }}
          >
            {featured.map((project) => (
              <article
                key={project.repoName}
                className="flex w-[82%] shrink-0 flex-col gap-3 rounded-2xl border border-slate-800 bg-[#0D121C] p-6 sm:p-8"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-[#E2A856]">{project.category}</p>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                  {project.curatedTitle}
                </h3>
                <p className="max-w-2xl text-sm text-slate-300 sm:text-base">{project.tagline}</p>
                {project.architectureHighlights?.length > 0 && (
                  <ul className="mt-1 space-y-1 text-xs text-slate-400">
                    {project.architectureHighlights.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-800 bg-[#080B11] px-3 py-1 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-sm">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 font-medium text-[#E2A856] hover:underline"
                  >
                    Read case study <ArrowRight className="size-4" />
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 text-slate-300 hover:text-white"
                    >
                      Repository <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}

            <div className="flex w-[82%] shrink-0 flex-col justify-center rounded-2xl border border-slate-800 bg-[#0D121C] px-6 py-10 sm:px-9">
              <h3 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                {projectCount >= 11 ? '11+ projects' : 'More projects'}
              </h3>
              <a
                href="#index"
                className="mt-3 inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-[#E2A856] hover:underline"
              >
                See the project index <ArrowDown className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => moveTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeIndex === idx ? 'w-6 bg-emerald-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
