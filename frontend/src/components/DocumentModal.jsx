import { ExternalLink } from 'lucide-react';
import Modal from './Modal';

export default function DocumentModal({ doc, onClose }) {
  const fullSizeUrl = doc.cloudinaryUrl || doc.previewUrl;
  const footer = (
    (fullSizeUrl || doc.verifyUrl || doc.credentialId || doc.issuedDate) && <footer className="shrink-0 space-y-2 border-t border-slate-800 bg-[#0B0F17] px-4 py-3 sm:px-6">
      {(doc.credentialId || doc.issuedDate) && (
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-200 [overflow-wrap:anywhere]">
          {doc.credentialId && <span>Credential ID: <strong>{doc.credentialId}</strong></span>}
          {doc.issuedDate && <span>Issued: {doc.issuedDate}</span>}
        </div>
      )}
      <div className="flex flex-wrap gap-x-5 text-sm font-medium text-[#E2A856]">
        {fullSizeUrl && (
          <a className="inline-flex min-h-10 items-center gap-1.5 hover:underline" href={fullSizeUrl} target="_blank" rel="noreferrer">
            Open full document <ExternalLink className="size-3.5" />
          </a>
        )}
        {doc.verifyUrl && (
          <a className="inline-flex min-h-10 items-center gap-1.5 hover:underline" href={doc.verifyUrl} target="_blank" rel="noreferrer">
            Verify online <ExternalLink className="size-3.5" />
          </a>
        )}
      </div>
    </footer>
  );

  return (
    <Modal title={doc.title} subtitle={doc.subtitle} footer={footer} onClose={onClose} wide>
      <div className="bg-[#07090E] p-2 sm:p-4">
        {doc.previewUrl ? (
          <img
            src={doc.previewUrl}
            alt={doc.title}
            decoding="async"
            className="mx-auto h-auto max-w-full rounded-md sm:max-h-[68dvh] sm:object-contain"
          />
        ) : (
          <p role="status" className="py-8 text-center text-sm text-slate-400">
            {doc.loading ? 'Loading document…' : 'Document preview unavailable.'}
          </p>
        )}
      </div>
    </Modal>
  );
}
