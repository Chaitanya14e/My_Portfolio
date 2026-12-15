import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function GlowingCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const haloX = useSpring(cursorX, { stiffness: 220, damping: 24, mass: 0.5 });
  const haloY = useSpring(cursorY, { stiffness: 220, damping: 24, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const timer = setTimeout(() => setEnabled(true), 0);

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, [role="button"]')
      );
      setHoveringInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Soft wide glowing aura */}
      <motion.div
        style={{ x: haloX, y: haloY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hoveringInteractive ? 74 : 44,
          height: hoveringInteractive ? 74 : 44,
          borderColor: hoveringInteractive
            ? 'rgba(226, 168, 86, 0.75)'
            : 'rgba(226, 168, 86, 0.38)',
          backgroundColor: hoveringInteractive
            ? 'rgba(226, 168, 86, 0.12)'
            : 'rgba(226, 168, 86, 0.04)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 rounded-full border shadow-[0_0_28px_rgba(226,168,86,0.35)] backdrop-blur-[1px]"
      />

      {/* Crisp glowing core dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hoveringInteractive ? 0.6 : 1 }}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#E2A856] shadow-[0_0_14px_#E2A856,0_0_28px_rgba(226,168,86,0.8)]"
      />
    </div>
  );
}
