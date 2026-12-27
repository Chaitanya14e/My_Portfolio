import { motion } from 'framer-motion';
import { Award, ExternalLink, Eye, ShieldCheck } from 'lucide-react';

const EXTRA_CERTIFICATIONS = [
  {
    slug: 'suraksha-hackathon-certificate',
    title: 'Suraksha Hackathon Certificate',
    issuer: 'Suraksha Hackathon',
    category: 'Hackathon',
    issuedDate: 'Dec 2026',
    previewUrl:
      'https://res.cloudinary.com/gcpfq4il/image/upload/v1798360587/portfolio/certifications/suraksha_hackathon_certificate.jpg',
    cloudinaryUrl:
      'https://res.cloudinary.com/gcpfq4il/image/upload/v1798360587/portfolio/certifications/suraksha_hackathon_certificate.pdf',
  },
];

export default function CertificationsSection({ certifications = [], loading, onPreviewDoc }) {
  const existingSlugs = new Set(certifications.map((c) => c.slug));
  const allCertifications = [
    ...EXTRA_CERTIFICATIONS.filter((c) => !existingSlugs.has(c.slug)),
    ...certifications,
  ];

  return (
    <section id="credentials" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#E2A856] mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Certifications &amp; Honors</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
            Certifications &amp; honors
          </h2>
        </motion.div>

        {loading && !allCertifications.length && <p role="status" className="text-sm text-slate-400">Loading certifications…</p>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allCertifications.map((cert, idx) => (
            <motion.article
              key={cert.slug || idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
              className="rounded-2xl bg-[#0E131D]/85 backdrop-blur-sm border border-slate-800/80 hover:border-[#E2A856]/35 transition-colors overflow-hidden flex flex-col justify-between"
            >
              <div>
                {cert.previewUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      onPreviewDoc({
                        title: cert.title,
                        subtitle: `${cert.issuer} · ${cert.issuedDate || ''}`,
                        previewUrl: cert.previewUrl,
                        cloudinaryUrl: cert.cloudinaryUrl,
                        verifyUrl: cert.verifyUrl,
                        credentialId: cert.credentialId,
                        issuedDate: cert.issuedDate,
                      })
                    }
                    className="w-full h-40 bg-[#07090E] border-b border-slate-800/80 overflow-hidden relative group cursor-pointer"
                  >
                    <img
                      src={cert.previewUrl}
                      alt={cert.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#080B11]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#080B11]/90 border border-slate-700 text-[11px] font-medium text-slate-200">
                      <Eye className="w-3 h-3 text-[#E2A856]" />
                      Inspect
                    </span>
                  </button>
                )}

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-[#E2A856]">{cert.category}</span>
                    {cert.issuedDate && <span className="text-slate-500">{cert.issuedDate}</span>}
                  </div>

                  <h3 className="text-base font-bold text-slate-100 leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#E2A856] shrink-0" />
                    <span>{cert.issuer}</span>
                  </p>

                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                {cert.credentialId ? (
                  <span className="text-[10px] font-mono text-slate-500 truncate">
                    ID: {cert.credentialId}
                  </span>
                ) : (
                  <span className="text-[10px] font-mono text-slate-500">Verified Record</span>
                )}

                <div className="flex items-center gap-2 shrink-0">
                  {cert.previewUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onPreviewDoc({
                          title: cert.title,
                          subtitle: `${cert.issuer} · ${cert.issuedDate || ''}`,
                          previewUrl: cert.previewUrl,
                          cloudinaryUrl: cert.cloudinaryUrl,
                          verifyUrl: cert.verifyUrl,
                          credentialId: cert.credentialId,
                          issuedDate: cert.issuedDate,
                        })
                      }
                      className="text-xs font-medium text-[#E2A856] hover:underline cursor-pointer"
                    >
                      View
                    </button>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-slate-100"
                    >
                      Verify
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
