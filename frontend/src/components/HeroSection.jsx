import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, FileText, MapPin, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import heroVisual from '../assets/hero-ai-visual.jpg';

function lerpColor(t) {
  // Blend left-to-right: #1fd8a0 (0) -> #4aa8ff (0.5) -> #ffb454 (1)
  const c1 = [31, 216, 160];
  const c2 = [74, 168, 255];
  const c3 = [255, 180, 84];
  let r, g, b;
  if (t < 0.5) {
    const k = t * 2;
    r = Math.round(c1[0] + (c2[0] - c1[0]) * k);
    g = Math.round(c1[1] + (c2[1] - c1[1]) * k);
    b = Math.round(c1[2] + (c2[2] - c1[2]) * k);
  } else {
    const k = (t - 0.5) * 2;
    r = Math.round(c2[0] + (c3[0] - c2[0]) * k);
    g = Math.round(c2[1] + (c3[1] - c2[1]) * k);
    b = Math.round(c2[2] + (c3[2] - c2[2]) * k);
  }
  return `rgb(${r},${g},${b})`;
}

export default function HeroSection({
  profile,
  githubStats,
  projectsCount,
  onOpenResume,
  onOpenChat,
}) {
  const sectionRef = useRef(null);
  const starCanvasRef = useRef(null);
  const laptopCanvasRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [assembled, setAssembled] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [counts, setCounts] = useState({ cgpa: '0.00', intern: 0, contrib: 0, proj: 0 });

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const targetContrib = githubStats?.totalContributions ?? 140;
  const targetProj = projectsCount || 14;

  // Observe section visibility
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // ~110 drifting stars with faint connecting lines
  useEffect(() => {
    const canvas = starCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: 0.8 + Math.random() * 1.4,
    }));

    let rafId = null;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!reducedMotion && inView) {
          s.x = (s.x + s.vx + canvas.width) % canvas.width;
          s.y = (s.y + s.vy + canvas.height) % canvas.height;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(203, 213, 225, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < stars.length; j++) {
          const s2 = stars[j];
          const dx = s.x - s2.x;
          const dy = s.y - s2.y;
          const dist = dx * dx + dy * dy;
          if (dist < 11000) {
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s2.x, s2.y);
            ctx.strokeStyle = `rgba(148, 163, 184, ${0.12 * (1 - dist / 11000)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion && inView) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [inView, reducedMotion]);

  // ~750 glowing dots swirling into a laptop in 3.5s
  useEffect(() => {
    const canvas = laptopCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 760;
    const H = 520;
    canvas.width = W;
    canvas.height = H;

    const targets = [];
    const addLine = (x1, y1, x2, y2, count) => {
      for (let i = 0; i < count; i++) {
        const t = count === 1 ? 0 : i / (count - 1);
        targets.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
      }
    };

    // Outer screen edge
    addLine(120, 36, 640, 36, 68);
    addLine(120, 344, 640, 344, 68);
    addLine(120, 36, 120, 344, 42);
    addLine(640, 36, 640, 344, 42);
    // Inner screen edge (double dotted edge)
    addLine(132, 48, 628, 48, 62);
    addLine(132, 332, 628, 332, 62);
    addLine(132, 48, 132, 332, 38);
    addLine(628, 48, 628, 332, 38);

    // Perspective base outline
    addLine(120, 348, 60, 468, 28);
    addLine(640, 348, 700, 468, 28);
    addLine(60, 468, 700, 468, 76);

    // 4 rows of keys in perspective
    for (let row = 0; row < 4; row++) {
      const y = 364 + row * 16;
      const inset = 112 - row * 10;
      addLine(inset, y, W - inset, y, 36);
    }

    // Trackpad
    addLine(315, 434, 445, 434, 16);
    addLine(315, 458, 445, 458, 16);
    addLine(315, 434, 315, 458, 8);
    addLine(445, 434, 445, 458, 8);

    const particles = targets.map((t) => ({
      sx: (Math.random() - 0.5) * W * 1.6 + W / 2,
      sy: (Math.random() - 0.5) * H * 1.6 + H / 2,
      swirl: (Math.random() - 0.5) * 3.2,
      tx: t.x,
      ty: t.y,
      color: lerpColor(Math.max(0, Math.min(1, (t.x - 60) / (W - 120)))),
      phase: Math.random() * Math.PI * 2,
      r: 1.5 + Math.random() * 0.9,
    }));

    if (reducedMotion) {
      setAssembled(true);
      ctx.clearRect(0, 0, W, H);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.tx, p.ty, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      return;
    }

    if (!inView) return;

    setAssembled(false);
    const duration = 3500;
    const start = performance.now();
    let rafId = null;
    let triggered = false;

    const draw = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const ease = 1 - Math.pow(1 - t, 3);

      ctx.clearRect(0, 0, W, H);

      const sweepX = t >= 1 ? (((elapsed - duration) % 3600) / 3600) * (W + 200) - 100 : -999;

      for (const p of particles) {
        const angle = (1 - ease) * p.swirl;
        const dx = p.sx - W / 2;
        const dy = p.sy - H / 2;
        const rx = dx * Math.cos(angle) - dy * Math.sin(angle) + W / 2;
        const ry = dx * Math.sin(angle) + dy * Math.cos(angle) + H / 2;

        const x = rx + (p.tx - rx) * ease;
        const y = ry + (p.ty - ry) * ease;

        const twinkle = t >= 1 ? 0.65 + 0.35 * Math.sin(now * 0.004 + p.phase) : 0.9;
        const nearSweep = t >= 1 && Math.abs(x - sweepX) < 35;

        ctx.beginPath();
        ctx.arc(x, y, nearSweep ? p.r * 1.45 : p.r, 0, Math.PI * 2);
        ctx.fillStyle = nearSweep ? '#ffffff' : p.color;
        ctx.globalAlpha = nearSweep ? 1 : twinkle;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (t >= 0.92 && !triggered) {
        triggered = true;
        setAssembled(true);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, reducedMotion]);

  // Count-up animation for the 4 cards once assembled
  useEffect(() => {
    if (!assembled) {
      setCounts({ cgpa: '0.00', intern: 0, contrib: 0, proj: 0 });
      return;
    }
    if (reducedMotion) {
      setCounts({ cgpa: '8.72', intern: 2, contrib: targetContrib, proj: targetProj });
      return;
    }

    const start = performance.now();
    const dur = 1200;
    let rafId = null;
    const tick = (now) => {
      const k = Math.min(1, (now - start) / dur);
      setCounts({
        cgpa: (8.72 * k).toFixed(2),
        intern: Math.round(2 * k),
        contrib: Math.round(targetContrib * k),
        proj: Math.round(targetProj * k),
      });
      if (k < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [assembled, targetContrib, targetProj, reducedMotion]);

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 6, ry: nx * 8 });
  };

  const cards = [
    { value: counts.cgpa, label: 'CGPA (4th Sem)' },
    { value: `${counts.intern}`, label: 'Internships' },
    { value: `${counts.contrib}+`, label: 'Contributions' },
    { value: `${counts.proj}`, label: 'Projects' },
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden border-b border-slate-800/60 bg-[#05070d] px-4 pt-24 pb-16 sm:px-8 lg:pr-14"
    >
      {/* 110 drifting stars + faint lines */}
      <canvas ref={starCanvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: Dotted Laptop Animation */}
        <div
          className="lg:col-span-7 w-full transition-transform duration-200 ease-out"
          style={{
            transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <div className="relative mx-auto aspect-[760/520] w-full max-w-[700px]">
            <canvas ref={laptopCanvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

            {/* Screen content fading in inside the dotted screen */}
            <div
              className={`absolute left-[17.5%] top-[9.5%] flex h-[54.5%] w-[65%] flex-col items-center justify-between gap-1.5 overflow-hidden rounded-lg p-2 sm:p-4 transition-opacity duration-700 ${
                assembled ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <div className="shrink-0 text-center">
                <p className="font-mono text-sm sm:text-xl md:text-2xl font-bold text-[#ffb454] drop-shadow-[0_0_16px_rgba(255,180,84,0.45)] leading-tight">
                  Chaitanya Arora
                </p>
                <p className="mt-0.5 hidden sm:inline-flex items-center justify-center gap-1.5 text-[10px] md:text-xs font-mono text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1fd8a0] animate-pulse" />
                  <span>Backend AI Engineer &amp; Full-Stack Builder</span>
                </p>
              </div>

              {/* Center graphic gently scaled so it never overlaps text */}
              <div className="flex-1 min-h-0 flex items-center justify-center w-full overflow-hidden">
                <div className="h-full max-h-[115px] aspect-[16/10] overflow-hidden rounded-lg border border-slate-800/70 bg-[#080b12]">
                  <img src={heroVisual} alt="AI Architecture" className="h-full w-full object-cover" />
                </div>
              </div>

              {/* 4 stat cards inside screen on sm+ */}
              <div className="hidden sm:grid w-full shrink-0 grid-cols-4 gap-1.5">
                {cards.map((c, idx) => (
                  <div
                    key={c.label}
                    style={{ transitionDelay: `${idx * 120}ms` }}
                    className={`rounded-md border border-slate-800/80 bg-[#080B11]/90 px-1.5 py-1 text-center transition-all duration-500 ${
                      assembled ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="font-mono text-xs md:text-sm font-bold text-slate-50 leading-tight">
                      {c.value}
                    </div>
                    <div className="truncate text-[8px] md:text-[9px] text-slate-400">{c.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 stat cards below laptop on narrow Android screens */}
          <div className="mx-auto mt-4 grid w-full max-w-sm grid-cols-2 gap-2.5 sm:hidden">
            {cards.map((c, idx) => (
              <div
                key={c.label}
                style={{ transitionDelay: `${idx * 120}ms` }}
                className={`rounded-xl border border-slate-800/80 bg-[#080B11]/90 px-3 py-2 text-center transition-all duration-500 ${
                  assembled ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                }`}
              >
                <div className="font-mono text-base font-bold text-slate-50">{c.value}</div>
                <div className="text-[11px] text-slate-400">{c.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Editorial Intro Content */}
        <div className="lg:col-span-5 space-y-5 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#111622]/90 px-3.5 py-1.5 font-mono text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-[#1fd8a0] animate-pulse" />
            <span>{profile?.availability || 'Open to Backend AI & Full-Stack Roles'}</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#ffb454]">
              {profile?.name || 'Chaitanya Arora'} · {profile?.roleHeadline || 'Backend AI Engineer'}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-bold tracking-tight text-slate-50 leading-[1.08]">
              Building <span className="text-[#ffb454]">grounded AI</span> &amp; resilient backend systems.
            </h1>
          </div>

          <p className="max-w-lg text-sm sm:text-base leading-relaxed text-slate-400">
            I design RAG pipelines, scalable APIs, vector search engines, and modern full-stack web applications focused on reliability and real-world impact.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#ffb454] px-5 py-2.5 text-sm font-semibold text-[#080B11] transition-colors hover:bg-amber-300"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-[#0D121C] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#1fd8a0]/60 hover:text-[#1fd8a0]"
            >
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </button>
            <button
              type="button"
              onClick={onOpenChat}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-800 bg-[#0D121C]/80 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-[#4aa8ff]/60 hover:text-[#4aa8ff]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Ask AI</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#1fd8a0]" />
              <span>{profile?.location || 'Noida, India'}</span>
            </span>
            <a
              href={profile?.socialLinks?.github || 'https://github.com/Chaitanya14e'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-100 transition-colors"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={profile?.socialLinks?.linkedin || 'https://www.linkedin.com/in/chaitanya-arora-btech'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-100 transition-colors"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="relative z-10 mx-auto mt-10 hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 transition-colors hover:text-[#ffb454]"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
