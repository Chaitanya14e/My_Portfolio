import { useCallback, useEffect, useRef, useState } from 'react';

// Editable laptop screen position (% of the source video frame)
export const LAPTOP_SCREEN = {
  x: 24,      // left %
  y: 18,      // top %
  width: 52,  // width %
  height: 58, // height %
};

function computeCoverRect(vw, vh, videoW, videoH, rectPct) {
  const srcW = videoW || 1920;
  const srcH = videoH || 1080;
  const scale = Math.max(vw / srcW, vh / srcH);
  const renderedW = srcW * scale;
  const renderedH = srcH * scale;
  const offsetX = (vw - renderedW) / 2;
  const offsetY = (vh - renderedH) / 2;

  return {
    left: offsetX + (rectPct.x / 100) * renderedW,
    top: offsetY + (rectPct.y / 100) * renderedH,
    width: (rectPct.width / 100) * renderedW,
    height: (rectPct.height / 100) * renderedH,
  };
}

export default function LoadingScreen({ onComplete }) {
  const videoRef = useRef(null);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'playing' | 'zooming'
  const [loadPct, setLoadPct] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const [zoomExpanded, setZoomExpanded] = useState(false);
  const [screenRect, setScreenRect] = useState(() =>
    computeCoverRect(window.innerWidth, window.innerHeight, 1920, 1080, LAPTOP_SCREEN)
  );

  // Disable scrolling during intro
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Smoothly animate 0% -> 100% over 1.5s minimum loading screen
  useEffect(() => {
    const start = performance.now();
    const minDuration = 1500;
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / minDuration) * 100));
      setLoadPct(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setMinTimeElapsed(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Update screen rect on resize
  useEffect(() => {
    const updateRect = () => {
      const v = videoRef.current;
      setScreenRect(
        computeCoverRect(
          window.innerWidth,
          window.innerHeight,
          v?.videoWidth || 1920,
          v?.videoHeight || 1080,
          LAPTOP_SCREEN
        )
      );
    };
    window.addEventListener('resize', updateRect);
    return () => window.removeEventListener('resize', updateRect);
  }, []);

  // Transition from loading -> playing once video is ready AND 1.5s has elapsed
  useEffect(() => {
    if (phase === 'loading' && videoReady && minTimeElapsed) {
      setLoadPct(100);
      setPhase('playing');
      videoRef.current?.play().catch(() => {});
    }
  }, [phase, videoReady, minTimeElapsed]);

  const handleVideoProgress = useCallback(() => {
    // Progress is driven smoothly over the 1.5s loading window
  }, []);

  const handleCanPlayThrough = useCallback(() => {
    setVideoReady(true);
    const v = videoRef.current;
    if (v) {
      setScreenRect(
        computeCoverRect(window.innerWidth, window.innerHeight, v.videoWidth, v.videoHeight, LAPTOP_SCREEN)
      );
    }
  }, []);

  const handleVideoEnded = useCallback(() => {
    const v = videoRef.current;
    if (v) {
      v.pause();
      setScreenRect(
        computeCoverRect(window.innerWidth, window.innerHeight, v.videoWidth, v.videoHeight, LAPTOP_SCREEN)
      );
    }
    setPhase('zooming');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setZoomExpanded(true));
    });
    setTimeout(() => {
      onComplete?.();
    }, 2050);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[120] h-[100dvh] w-[100vw] overflow-hidden bg-[#070A12]">
      {/* Full-window pre-rendered video */}
      <video
        ref={videoRef}
        src="/intro.mp4"
        muted
        playsInline
        preload="auto"
        onProgress={handleVideoProgress}
        onCanPlayThrough={handleCanPlayThrough}
        onLoadedData={handleCanPlayThrough}
        onEnded={handleVideoEnded}
        className="fixed inset-0 h-[100dvh] w-[100vw] object-cover object-center"
      />

      {/* Phase 1: Loading overlay (0-100% at bottom-left, no blur over video) */}
      {phase === 'loading' && (
        <div className="fixed bottom-8 left-8 z-20 flex flex-col gap-2">
          <div className="font-mono text-4xl sm:text-5xl font-bold tracking-tight text-emerald-400 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            {loadPct}%
          </div>
          <div className="h-1.5 w-52 overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-200"
              style={{ width: `${loadPct}%` }}
            />
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-300 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
            Loading experience...
          </p>
        </div>
      )}

      {/* Phase 3: HTML preview of home page placed over laptop screen, zooming to 100vw x 100dvh over 2s */}
      {phase === 'zooming' && (
        <div
          className="fixed z-30 overflow-hidden bg-[#090D16] shadow-2xl transition-all duration-[2000ms] ease-in-out"
          style={
            zoomExpanded
              ? { left: 0, top: 0, width: '100vw', height: '100dvh', borderRadius: 0 }
              : {
                  left: `${screenRect.left}px`,
                  top: `${screenRect.top}px`,
                  width: `${screenRect.width}px`,
                  height: `${screenRect.height}px`,
                  borderRadius: '8px',
                }
          }
        >
          <div className="flex h-full w-full flex-col justify-center px-6 sm:px-12">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E2A856]">
              Chaitanya Arora · Backend AI Engineer
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50">
              Building <span className="text-[#E2A856]">grounded AI</span> &amp; resilient backend systems.
            </h1>
            <p className="mt-3 max-w-xl text-xs sm:text-base text-slate-400">
              I build RAG agents, APIs, and full-stack applications.
            </p>
          </div>
        </div>
      )}

      {/* Skip intro button */}
      <button
        type="button"
        onClick={() => onComplete?.()}
        className="fixed bottom-6 right-6 z-40 cursor-pointer rounded-full border border-slate-700 bg-[#0D121C]/90 px-4 py-2 font-mono text-xs text-slate-200 hover:border-emerald-500/60 hover:text-emerald-300"
      >
        Skip intro
      </button>
    </div>
  );
}
