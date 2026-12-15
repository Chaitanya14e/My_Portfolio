import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const INDEX_CATEGORIES = [
  'All',
  'AI & LLM',
  'Backend & APIs',
  'Systems & DSA',
  'Full-Stack',
  'Computer Vision',
];

export default function ProjectsIndexSection({ projects = [], onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Show projects beyond top 3 by default in Index (or all matching when filtering a specific category)
  const indexProjects = useMemo(() => {
    const pool = selectedCategory === 'All' ? projects.slice(3) : projects.filter((p) => p.category === selectedCategory);
    return pool;
  }, [projects, selectedCategory]);

  return (
    <section
      id="index"
      className="portfolio-page min-h-screen flex flex-col justify-center py-24 border-b border-slate-800/60"
    >
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8">
        {/* Header + Filter Pills matching screenshot */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-slate-50">
            Index
          </h2>

          <div className="flex flex-wrap gap-2">
            {INDEX_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#ECE7DC] text-[#080B11]'
                      : 'border border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean editorial rows */}
        <div className="divide-y divide-slate-800/70 border-t border-b border-slate-800/70">
          {indexProjects.map((project, idx) => {
            const displayNumber =
              selectedCategory === 'All'
                ? String(idx + 4).padStart(2, '0')
                : String(idx + 1).padStart(2, '0');
            const year = project.pushedAt
              ? new Date(project.pushedAt).getFullYear()
              : 2026;

            return (
              <motion.div
                key={project.repoName}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                className="group py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start md:items-center hover:bg-slate-900/25 px-2 -mx-2 rounded-xl transition-colors"
              >
                <div className="md:col-span-1 font-mono text-xs text-slate-500">
                  {displayNumber}
                </div>

                <div className="md:col-span-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject?.(project)}
                    className="text-left text-xl sm:text-2xl font-light text-slate-100 group-hover:text-[#E2A856] transition-colors cursor-pointer"
                  >
                    {project.curatedTitle}
                  </button>
                </div>

                <div className="md:col-span-6 space-y-1.5">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.tagline}
                  </p>
                  <p className="text-xs font-mono text-slate-500">
                    {(project.techStack || []).slice(0, 5).join(' · ')}
                  </p>
                </div>

                <div className="md:col-span-1 flex items-center justify-between md:justify-end gap-3 text-xs font-mono text-slate-500">
                  <span>{year}</span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.curatedTitle} on GitHub`}
                    className="text-slate-400 hover:text-[#E2A856] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
