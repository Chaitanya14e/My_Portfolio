import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader({ isReady, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      // Smoothly advance toward 88% while data loads, then finish cleanly to 100% once ready
      const target = isReady ? 100 : 88;
      const duration = isReady ? 1150 : 1800;
      const eased = Math.min(1, elapsed / duration);
      const nextVal = Math.round(eased * target);

      setProgress((prev) => {
        const val = Math.max(prev, nextVal);
        if (isReady && val >= 100) {
          return 100;
        }
        return val;
      });

      if (isReady && eased >= 1) {
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 280);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isReady, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#06080D] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          {/* Ambient radial glow */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-[420px] h-[420px] rounded-full bg-[#E2A856]/15 blur-[130px] pointer-events-none"
          />

          <div className="relative w-full max-w-sm space-y-6 text-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="mx-auto w-14 h-14 rounded-2xl bg-[#E2A856]/15 border border-[#E2A856]/40 flex items-center justify-center font-mono text-lg font-bold text-[#E2A856] shadow-[0_0_32px_rgba(226,168,86,0.25)]"
            >
              CA
            </motion.div>

            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-[0.28em] text-slate-400">
                Chaitanya Arora
              </p>
              <div className="text-5xl sm:text-6xl font-bold font-mono tracking-tight text-slate-50 tabular-nums">
                {progress}
                <span className="text-[#E2A856] text-3xl ml-1">%</span>
              </div>
            </div>

            <div className="w-full h-1.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#b97e2f] via-[#E2A856] to-amber-300 shadow-[0_0_14px_rgba(226,168,86,0.7)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
