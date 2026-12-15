import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, GitBranch } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

function getCellColor(count) {
  if (!count) return 'bg-[#111622] border border-slate-800/60';
  if (count === 1) return 'bg-[#46361D] border border-[#5a4525]';
  if (count <= 3) return 'bg-[#7A592A] border border-[#946c33]';
  if (count <= 6) return 'bg-[#B4813B] border border-[#c79147]';
  return 'bg-[#E2A856] border border-[#f0bc71]';
}

export default function GithubContributionsSection({ githubStats }) {
  const [hoveredDay, setHoveredDay] = useState(null);

  if (!githubStats) return null;

  const weeks = githubStats.weeks || [];

  return (
    <section id="github" className="portfolio-page min-h-screen flex flex-col justify-center py-24 border-b border-slate-800/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#E2A856] mb-3">
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub Contributions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
              A year of consistent shipping.
            </h2>
          </div>

          <a
            href={githubStats.profileUrl || 'https://github.com/Chaitanya14e'}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0E131D] border border-slate-800 hover:border-slate-700 text-xs font-mono text-slate-200 transition-colors self-start"
          >
            <GitBranch className="w-3.5 h-3.5 text-[#E2A856]" />
            @{githubStats.username}
          </a>
        </motion.div>

        <div className="rounded-2xl bg-[#0E131D] border border-slate-800/80 p-6 space-y-6">
          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-[#080B11] border border-slate-800/80 p-4">
              <div className="text-2xl font-bold font-mono text-slate-50">
                {githubStats.totalContributions}
              </div>
              <div className="text-xs text-slate-400 mt-1">Contributions (12 mo)</div>
            </div>
            <div className="rounded-xl bg-[#080B11] border border-slate-800/80 p-4">
              <div className="text-2xl font-bold font-mono text-slate-50">
                {githubStats.publicRepos}
              </div>
              <div className="text-xs text-slate-400 mt-1">Public Repositories</div>
            </div>
            <div className="rounded-xl bg-[#080B11] border border-slate-800/80 p-4">
              <div className="text-2xl font-bold font-mono text-[#E2A856] flex items-center gap-1.5">
                {githubStats.longestStreak}d
                <Flame className="w-4 h-4" />
              </div>
              <div className="text-xs text-slate-400 mt-1">Longest Streak</div>
            </div>
            <div className="rounded-xl bg-[#080B11] border border-slate-800/80 p-4">
              <div className="text-2xl font-bold font-mono text-emerald-400">
                {githubStats.topLanguages?.[0]?.name || 'Python'}
              </div>
              <div className="text-xs text-slate-400 mt-1">Top Language</div>
            </div>
          </div>

          {/* 53-week Contribution Calendar */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
              <span>
                {hoveredDay
                  ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.date}`
                  : 'Hover over any square to inspect daily activity'}
              </span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="w-3 h-3 rounded-sm bg-[#111622] border border-slate-800" />
                <span className="w-3 h-3 rounded-sm bg-[#46361D]" />
                <span className="w-3 h-3 rounded-sm bg-[#7A592A]" />
                <span className="w-3 h-3 rounded-sm bg-[#B4813B]" />
                <span className="w-3 h-3 rounded-sm bg-[#E2A856]" />
                <span>More</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="inline-flex gap-[3px] min-w-max">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {(week.contributionDays || []).map((day) => (
                      <div
                        key={day.date}
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`w-3 h-3 rounded-[3px] transition-transform hover:scale-125 ${getCellColor(
                          day.count
                        )}`}
                        title={`${day.count} contributions on ${day.date}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Language Distribution */}
          {githubStats.topLanguages?.length > 0 && (
            <div className="pt-4 border-t border-slate-800/80 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Repository Language Breakdown
              </div>
              <div className="flex flex-wrap gap-2.5">
                {githubStats.topLanguages.map((lang) => (
                  <div
                    key={lang.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#080B11] border border-slate-800 text-xs font-mono"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#E2A856]" />
                    <span className="text-slate-200">{lang.name}</span>
                    <span className="text-slate-500">{lang.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
