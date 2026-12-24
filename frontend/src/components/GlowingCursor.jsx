import { useEffect, useRef } from 'react';

export default function GlowingCursor() {
  const haloRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const halo = haloRef.current;
    const dot = dotRef.current;
    if (!halo || !dot) return;

    let mouseX = -100;
    let mouseY = -100;
    let haloX = -100;
    let haloY = -100;
    let visible = false;
    let hovering = false;
    let rafId = null;

    const render = () => {
      haloX += (mouseX - haloX) * 0.2;
      haloY += (mouseY - haloY) * 0.2;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${hovering ? 0.6 : 1})`;
      halo.style.transform = `translate3d(${haloX}px, ${haloY}px, 0) translate(-50%, -50%) scale(${hovering ? 1.65 : 1})`;

      if (visible) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        haloX = mouseX;
        haloY = mouseY;
        halo.style.opacity = '1';
        dot.style.opacity = '1';
        if (!rafId) rafId = requestAnimationFrame(render);
      }

      const isInteractive = Boolean(
        e.target?.closest?.('a, button, input, textarea, [role="button"]')
      );
      if (isInteractive !== hovering) {
        hovering = isInteractive;
        halo.style.borderColor = hovering ? 'rgba(16, 185, 129, 0.75)' : 'rgba(16, 185, 129, 0.38)';
        halo.style.backgroundColor = hovering ? 'rgba(16, 185, 129, 0.12)' : 'rgba(16, 185, 129, 0.04)';
      }
    };

    const onLeave = () => {
      visible = false;
      halo.style.opacity = '0';
      dot.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      <div
        ref={haloRef}
        style={{ opacity: 0, willChange: 'transform' }}
        className="fixed top-0 left-0 w-11 h-11 rounded-full border border-emerald-500/40 bg-emerald-500/[0.04] transition-[opacity,border-color,background-color] duration-150"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0, willChange: 'transform' }}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#10B981] transition-opacity duration-150"
      />
    </div>
  );
}
