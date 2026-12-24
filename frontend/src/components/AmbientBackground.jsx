import { useEffect, useRef } from 'react';

export default function AmbientBackground() {
  const progressRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    const progressEl = progressRef.current;
    const spotlightEl = spotlightRef.current;

    let scrollRaf = null;
    const updateScroll = () => {
      scrollRaf = null;
      if (!progressEl) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScroll);
    };

    let moveRaf = null;
    let lastX = -400;
    let lastY = -400;
    const updateSpotlight = () => {
      moveRaf = null;
      if (!spotlightEl) return;
      spotlightEl.style.background = `radial-gradient(560px circle at ${lastX}px ${lastY}px, rgba(16, 185, 129, 0.12), rgba(6, 182, 212, 0.04) 40%, transparent 72%)`;
    };

    const onMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!moveRaf) moveRaf = requestAnimationFrame(updateSpotlight);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      if (moveRaf) cancelAnimationFrame(moveRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <div
        ref={progressRef}
        style={{ transform: 'scaleX(0)', willChange: 'transform' }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-emerald-500/40 via-emerald-400 to-cyan-400 z-50 pointer-events-none"
      />

      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#090D16]">
        <div className="absolute inset-0 bg-grid-subtle opacity-95" />
        <div ref={spotlightRef} className="hidden md:block absolute inset-0" />
        <div className="absolute -top-36 left-[10%] w-[520px] h-[520px] rounded-full bg-emerald-500/[0.07] blur-[110px]" />
        <div className="absolute top-[36%] -right-28 w-[500px] h-[500px] rounded-full bg-cyan-500/[0.06] blur-[110px]" />
        <div className="absolute -bottom-40 left-[28%] w-[480px] h-[480px] rounded-full bg-emerald-400/[0.05] blur-[110px]" />
      </div>
    </>
  );
}
