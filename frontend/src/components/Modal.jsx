import { useId, useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Modal({ title, subtitle, footer, wide = false, onClose, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`portfolio-dialog ${wide ? 'max-w-4xl' : 'max-w-2xl'}`}
    >
      <div className="flex max-h-[inherit] min-w-0 flex-col overflow-hidden rounded-2xl">
        <header className="flex shrink-0 items-start justify-between gap-2 border-b border-slate-800 px-4 py-3 sm:px-6 sm:py-4">
          <div className="min-w-0">
            {subtitle && <p className="text-xs font-medium text-[#E2A856]">{subtitle}</p>}
            <h2 id={titleId} className="mt-0.5 text-lg font-semibold text-slate-100 sm:text-2xl">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <X className="size-5" />
          </button>
        </header>
        <div className="min-h-0 overflow-y-auto overscroll-contain">{children}</div>
        {footer}
      </div>
    </dialog>
  );
}
