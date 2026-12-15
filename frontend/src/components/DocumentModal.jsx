import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';

export default function DocumentModal({ doc, onClose }) {
  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] bg-[#0E131D] border border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-mono text-[#E2A856]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{doc.subtitle || 'Verified Document'}</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-slate-100 truncate mt-0.5">
                  {doc.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {doc.verifyUrl && (
                  <a
                    href={doc.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E2A856]/15 border border-[#E2A856]/30 text-[#E2A856] hover:bg-[#E2A856]/25 text-xs font-medium transition-colors"
                  >
                    Verify Online
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#07090E] p-4 sm:p-6 flex items-center justify-center">
              {doc.previewUrl ? (
                <img
                  src={doc.previewUrl}
                  alt={doc.title}
                  className="max-w-full max-h-[72vh] rounded-lg border border-slate-800 object-contain shadow-lg"
                />
              ) : (
                <div className="text-sm text-slate-400 py-12 text-center">
                  Document preview unavailable.
                </div>
              )}
            </div>

            {doc.credentialId && (
              <div className="px-5 py-3 border-t border-slate-800 bg-[#0B0F17] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono">
                <span>Credential ID: {doc.credentialId}</span>
                {doc.issuedDate && <span>Issued: {doc.issuedDate}</span>}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
