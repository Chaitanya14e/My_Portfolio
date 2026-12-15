import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Layers } from 'lucide-react';

const CALLOUTS = [
  'YOLOv8 + BiGRU',
  'Weaviate + Groq',
  '1 GB · 12+ Langs',
];

function ConstellationDecor() {
  return (
    <svg
      viewBox="0 0 220 90"
      className="w-44 sm:w-52 h-20 opacity-75 pointer-events-none select-none"
      fill="none"
    >
      <polyline
        points="14,14 68,26 112,56 138,54 146,78 192,42"
        stroke="rgba(226,168,86,0.45)"
        strokeWidth="1.1"
      />
      {[
        [14, 14],
        [68, 26],
        [112, 56],
        [138, 54],
        [146, 78],
        [192, 42],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i === 0 || i === 4 ? 2.6 : 1.9} fill="#E2A856" />
      ))}
    </svg>
  );
}

export default function ProjectsSection({ projects = [], onSelectProject }) {
  const trackRef = useRef(null);

  const topThree = projects.slice(0, 3);
  const remainingCount = Math.max(0, projects.length - topThree.length);

  const scrollTrack = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.78, 760);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToIndex = () => {
    document.getElementById('index')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      className="portfolio-page min-h-screen flex flex-col justify-center py-24 border-b border-slate-800/60 overflow-hidden"
    >
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#E2A856] mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
              Things I&apos;ve built, and shipped.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full border border-slate-800 bg-[#0D121C] hover:border-[#E2A856]/60 text-slate-300 hover:text-[#E2A856] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Next project"
              className="w-10 h-10 rounded-full border border-slate-800 bg-[#0D121C] hover:border-[#E2A856]/60 text-slate-300 hover:text-[#E2A856] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Editorial Card Track */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8">
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {topThree.map((project, idx) => (
            <motion.article
              key={project.repoName}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="snap-start shrink-0 w-[88vw] sm:w-[600px] lg:w-[740px] rounded-3xl bg-[#0D121C]/90 backdrop-blur-md border border-slate-800/90 hover:border-[#E2A856]/40 transition-colors p-7 sm:p-10 flex flex-col justify-between min-h-[390px]"
            >
              {/* Card top metadata */}
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs tracking-[0.22em] text-slate-500">
                  0{idx + 1} / 0{topThree.length}
                </span>
                <div className="flex flex-col items-end gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    {project.category}
                  </span>
                  <div className="hidden sm:block -mb-8 -mt-1">
                    <ConstellationDecor />
                  </div>
                </div>
              </div>

              {/* Card main 2-column content */}
              <div className="grid sm:grid-cols-12 gap-6 items-end pt-6">
                <div className="sm:col-span-6 space-y-4">
                  <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-slate-50 leading-tight">
                    {project.curatedTitle}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{project.tagline}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {(project.techStack || []).slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-3 py-1 rounded-full border border-slate-800 bg-[#080B11]/80 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-6 space-y-4 sm:pl-4">
                  <div className="text-2xl sm:text-3xl font-light tracking-tight text-[#E2A856]">
                    {CALLOUTS[idx] || project.primaryLanguage}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-6 pt-2 text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => onSelectProject?.(project)}
                      className="text-slate-100 hover:text-[#E2A856] border-b border-slate-700 hover:border-[#E2A856] pb-1 transition-colors cursor-pointer"
                    >
                      Read case study →
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 uppercase tracking-[0.16em] text-slate-300 hover:text-[#E2A856] border-b border-slate-700 hover:border-[#E2A856] pb-1 transition-colors"
                    >
                      Repository
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

          {/* 4th End Card: "X more projects..." -> See the Index */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="snap-start shrink-0 w-[80vw] sm:w-[420px] rounded-3xl bg-[#090D15]/70 border border-slate-800/70 p-8 sm:p-10 flex flex-col justify-center gap-8 min-h-[390px]"
          >
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-slate-100 leading-snug">
              {remainingCount > 0 ? `${remainingCount} more` : 'Explore all'} projects, from{' '}
              <span className="text-[#E2A856]">AI agents</span> to{' '}
              <span className="text-[#E2A856]">backend systems</span>.
            </h3>

            <button
              type="button"
              onClick={scrollToIndex}
              className="group inline-flex items-center gap-4 text-left cursor-pointer self-start"
            >
              <span className="w-12 h-12 rounded-full border border-slate-700 group-hover:border-[#E2A856] group-hover:bg-[#E2A856]/10 flex items-center justify-center text-slate-200 group-hover:text-[#E2A856] transition-colors">
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-slate-300 group-hover:text-[#E2A856] transition-colors">
                See the Index
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
