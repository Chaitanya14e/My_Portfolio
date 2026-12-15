import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

export default function SkillsSection({ profile }) {
  const skillGroups = profile?.skills || [];
  const interests = profile?.areasOfInterest || [];

  return (
    <section id="skills" className="portfolio-page min-h-screen flex flex-col justify-center py-24 border-b border-slate-800/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#E2A856] mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Toolkit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
            Languages, AI frameworks &amp; infrastructure.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl bg-[#0E131D] border border-slate-800/80 p-5 space-y-3.5"
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#E2A856]">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {(group.items || []).map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded-lg bg-[#080B11] border border-slate-800 text-slate-200 hover:border-[#E2A856]/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {interests.length > 0 && (
          <div className="mt-8 rounded-2xl bg-[#0E131D] border border-slate-800/80 p-5 flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-2">
              Areas of Interest:
            </span>
            {interests.map((interest) => (
              <span
                key={interest}
                className="text-xs font-medium px-3 py-1 rounded-full bg-[#E2A856]/10 border border-[#E2A856]/25 text-[#E2A856]"
              >
                {interest}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
