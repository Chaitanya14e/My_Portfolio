import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring } from 'framer-motion';

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 22 });

  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothX}px ${smoothY}px, rgba(226, 168, 86, 0.13), rgba(56, 189, 248, 0.04) 40%, transparent 72%)`;

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Top scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#E2A856]/40 via-[#E2A856] to-amber-300 z-50 pointer-events-none"
      />

      {/* Ambient animated canvas */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#080B11]">
        {/* Architectural subtle grid */}
        <div className="absolute inset-0 bg-grid-subtle opacity-95" />

        {/* Interactive glowing pointer spotlight */}
        <motion.div className="hidden md:block absolute inset-0" style={{ background: spotlight }} />

        {/* Animated diagonal light beam */}
        <motion.div
          animate={{ x: ['-25%', '115%'], opacity: [0, 0.35, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
          className="absolute -top-24 left-0 w-[380px] h-[140vh] rotate-[22deg] bg-gradient-to-r from-transparent via-[#E2A856]/[0.05] to-transparent blur-2xl"
        />

        {/* Slow drifting warm amber orb */}
        <motion.div
          animate={{
            x: [0, 90, -50, 0],
            y: [0, 55, -35, 0],
            scale: [1, 1.15, 0.94, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 left-[10%] w-[560px] h-[560px] rounded-full bg-[#E2A856]/[0.085] blur-[130px]"
        />

        {/* Slow drifting cool cyan-slate orb */}
        <motion.div
          animate={{
            x: [0, -90, 60, 0],
            y: [0, -65, 45, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[36%] -right-28 w-[540px] h-[540px] rounded-full bg-sky-500/[0.075] blur-[140px]"
        />

        {/* Subtle bottom warm glow */}
        <motion.div
          animate={{
            x: [0, 65, -45, 0],
            y: [0, -45, 30, 0],
            opacity: [0.45, 0.85, 0.45],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-40 left-[28%] w-[500px] h-[500px] rounded-full bg-[#E2A856]/[0.06] blur-[140px]"
        />

        {/* Floating ambient particles */}
        {[
          { top: '14%', left: '18%', delay: 0, dur: 6.5 },
          { top: '24%', left: '76%', delay: 1.2, dur: 8.5 },
          { top: '42%', left: '34%', delay: 0.6, dur: 7.5 },
          { top: '56%', left: '12%', delay: 2.0, dur: 8 },
          { top: '66%', left: '84%', delay: 0.9, dur: 9.5 },
          { top: '79%', left: '48%', delay: 2.7, dur: 7 },
          { top: '88%', left: '22%', delay: 1.4, dur: 8.8 },
        ].map((dot, idx) => (
          <motion.span
            key={idx}
            style={{ top: dot.top, left: dot.left }}
            animate={{ y: [-14, 18, -14], opacity: [0.15, 0.65, 0.15], scale: [0.9, 1.3, 0.9] }}
            transition={{
              duration: dot.dur,
              delay: dot.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#E2A856]/70 shadow-[0_0_8px_rgba(226,168,86,0.6)]"
          />
        ))}
      </div>
    </>
  );
}
