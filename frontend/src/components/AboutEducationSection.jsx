import { motion } from 'framer-motion';
import { Award, GraduationCap, User } from 'lucide-react';

export default function AboutEducationSection({ profile }) {
  const story = profile?.aboutStory || [];
  const education = profile?.education || [];
  const achievements = profile?.achievements || [];

  return (
    <section id="about" className="portfolio-page min-h-screen flex flex-col justify-center py-24 border-b border-slate-800/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#E2A856] mb-3">
            <User className="w-3.5 h-3.5" />
            <span>About &amp; Education</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
            Engineering with clarity, latency discipline &amp; grounded AI.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Narrative + Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {story.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="rounded-2xl bg-[#0E131D] border border-slate-800/80 p-5 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#E2A856]">
                <Award className="w-4 h-4" />
                <span>Key Achievements</span>
              </div>
              <ul className="space-y-2">
                {achievements.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E2A856] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              <GraduationCap className="w-4 h-4 text-[#E2A856]" />
              <span>Academic Background</span>
            </div>

            {education.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#0E131D] border border-slate-800/80 hover:border-slate-700/80 transition-colors p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-slate-100">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-slate-300">{edu.degree}</p>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#080B11] border border-slate-800 text-[#E2A856]">
                    {edu.period}
                  </span>
                </div>

                <div className="text-sm font-mono text-emerald-400">{edu.grade}</div>

                {edu.highlights?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {edu.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="text-xs px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-800 text-slate-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
