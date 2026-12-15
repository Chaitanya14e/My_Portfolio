import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Featured' },
  { id: 'index', label: 'Index' },
  { id: 'github', label: 'GitHub' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionRail() {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Section navigation"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollTo(sec.id)}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5"
          >
            <span
              className={`text-[10px] font-mono uppercase tracking-widest transition-all ${
                isActive
                  ? 'opacity-100 text-[#E2A856]'
                  : 'opacity-0 group-hover:opacity-100 text-slate-400'
              }`}
            >
              {sec.label}
            </span>
            <span className="relative flex items-center justify-center w-3 h-3">
              {isActive && (
                <motion.span
                  layoutId="section-rail-glow"
                  className="absolute inset-0 rounded-full bg-[#E2A856]/30 blur-[3px]"
                />
              )}
              <span
                className={`rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-[#E2A856] shadow-[0_0_10px_#E2A856]'
                    : 'w-1.5 h-1.5 bg-slate-600 group-hover:bg-slate-300'
                }`}
              />
            </span>
          </button>
        );
      })}
    </aside>
  );
}
