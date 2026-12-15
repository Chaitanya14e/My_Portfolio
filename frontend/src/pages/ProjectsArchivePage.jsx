import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, FolderGit2, RefreshCw, Search } from 'lucide-react';
import { syncGithubPortfolio } from '../lib/api';

const CATEGORIES = ['All', 'AI & LLM', 'Computer Vision', 'Backend & APIs', 'Systems & DSA', 'Full-Stack'];

export default function ProjectsArchivePage({ projects = [], onRefresh }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [syncing, setSyncing] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat = category === 'All' || p.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.curatedTitle?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.tagline?.toLowerCase().includes(q) ||
        p.repoName?.toLowerCase().includes(q) ||
        (p.techStack || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, query, category]);

  const handleSync = async () => {
    setSyncing(true);
    try {
      await syncGithubPortfolio();
      await onRefresh?.();
    } finally {
      setSyncing(false);
    }
  };

  return (
    <main className="pt-28 pb-20 min-h-screen max-w-6xl mx-auto px-5 sm:px-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E2A856] hover:underline mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Overview
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
            All GitHub Repositories
          </h1>
          <p className="text-sm text-slate-400 mt-1.5">
            {projects.length} curated engineering projects.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSync}
          disabled={syncing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0E131D] border border-slate-800 hover:border-slate-700 text-xs font-mono text-slate-200 transition-colors cursor-pointer self-start"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#E2A856] ${syncing ? 'animate-spin' : ''}`} />
          {syncing ? 'Syncing GitHub...' : 'Refresh from GitHub'}
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by project title, tech stack, or description..."
            className="w-full bg-[#0E131D] border border-slate-800 focus:border-[#E2A856] rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#E2A856] text-[#080B11] font-semibold'
                  : 'bg-[#0E131D] border border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, idx) => (
          <motion.article
            key={project.repoName}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.3) }}
            className="rounded-2xl bg-[#0E131D] border border-slate-800/80 hover:border-[#E2A856]/40 transition-all p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#080B11] border border-slate-800 text-[#E2A856]">
                  {project.category}
                </span>
                <span className="text-[11px] font-mono text-slate-500">{project.primaryLanguage}</span>
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-100">{project.curatedTitle}</h2>
                <p className="text-xs text-slate-400 mt-1">{project.tagline}</p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-800/70">
              <div className="flex flex-wrap gap-1.5">
                {(project.techStack || []).slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#080B11] border border-slate-800 text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500 flex items-center gap-1.5">
                  <FolderGit2 className="w-3.5 h-3.5" />
                  {project.primaryLanguage || 'Engineering'}
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#E2A856] hover:underline"
                >
                  Source
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </main>
  );
}
