import { motion } from 'framer-motion';
import { Briefcase, Calendar, ExternalLink, FileCheck2, MapPin } from 'lucide-react';

export default function ExperienceSection({ experiences = [], onPreviewDoc }) {
  return (
    <section id="experience" className="portfolio-page min-h-screen flex flex-col justify-center py-24 border-b border-slate-800/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#E2A856] mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
            Where I&apos;ve built &amp; mentored.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.slug || idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl bg-[#0E131D]/85 backdrop-blur-sm border border-slate-800/80 hover:border-[#E2A856]/35 transition-colors p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono text-[#E2A856] uppercase tracking-wider">
                      {exp.company}
                    </span>
                    <h3 className="text-xl font-bold text-slate-50 mt-0.5">{exp.role}</h3>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#080B11] border border-slate-800 text-slate-300">
                    {exp.durationLabel}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#E2A856]" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E2A856]" />
                    {exp.workMode}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{exp.summary}</p>

                {exp.highlights?.length > 0 && (
                  <ul className="space-y-2">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E2A856] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#080B11] border border-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {exp.documents?.length > 0 && (
                <div className="pt-4 border-t border-slate-800/80 space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Verified Credentials
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.documents.map((doc, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onPreviewDoc({
                              title: doc.title,
                              subtitle: `${exp.company} · ${exp.role}`,
                              previewUrl: doc.previewUrl,
                              verifyUrl: doc.verifyUrl,
                              credentialId: doc.credentialId,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E2A856]/12 hover:bg-[#E2A856]/22 border border-[#E2A856]/30 text-[#E2A856] text-xs font-medium transition-colors cursor-pointer"
                        >
                          <FileCheck2 className="w-3.5 h-3.5" />
                          {doc.kind === 'recommendation'
                            ? 'Recommendation Letter'
                            : doc.kind === 'offer_letter'
                            ? 'Offer Letter'
                            : 'Completion Certificate'}
                        </button>
                        {doc.verifyUrl && (
                          <a
                            href={doc.verifyUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Verify credential externally"
                            className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
