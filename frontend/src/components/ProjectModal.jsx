import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#0D121C] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#E2A856]">
                  <Layers className="w-3.5 h-3.5" />
                  <span>{project.category}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-slate-50">
                  {project.curatedTitle}
                </h3>
                <p className="text-sm text-slate-400">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
                aria-label="Close project details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.description}
            </p>

            {project.architectureHighlights?.length > 0 && (
              <div className="rounded-2xl bg-[#080B11] border border-slate-800/80 p-5 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-[#E2A856]">
                  Architecture &amp; Highlights
                </div>
                <ul className="space-y-2">
                  {project.architectureHighlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E2A856] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {(project.techStack || []).map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono px-3 py-1 rounded-full bg-[#080B11] border border-slate-800 text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-500">
                {project.primaryLanguage || 'Engineering Build'}
              </span>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E2A856] hover:bg-[#ebb76d] text-[#080B11] text-xs font-semibold transition-colors"
              >
                Open Repository
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
