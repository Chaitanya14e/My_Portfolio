import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Briefcase, FolderGit2, X } from 'lucide-react';

const CATEGORY_META = [
  {
    name: 'Languages',
    accent: 'text-[#ffb454] border-[#ffb454]/60',
    keywords: ['python', 'java', 'javascript', 'typescript', 'c++', 'sql', 'html', 'css', 'c'],
  },
  {
    name: 'AI & ML',
    accent: 'text-[#1fd8a0] border-[#1fd8a0]/60',
    keywords: ['pytorch', 'langchain', 'rag', 'llm', 'nlp', 'yolov8', 'efficientnet', 'bigru', 'computer vision', 'ollama', 'vector', 'weaviate', 'ai', 'ml', 'document parsing', 'video processing', 'evidence'],
  },
  {
    name: 'Backend & Data',
    accent: 'text-[#4aa8ff] border-[#4aa8ff]/60',
    keywords: ['fastapi', 'node', 'express', 'postgresql', 'postgres', 'mongodb', 'redis', 'rest', 'api', 'jwt', 'scraping', 'docker', 'cloudinary', 'supabase', 'mysql'],
  },
  {
    name: 'Frontend & Tools',
    accent: 'text-[#ffb454] border-[#ffb454]/60',
    keywords: ['react', 'vite', 'tailwind', 'framer', 'git', 'github', 'vercel', 'linux', 'postman', 'next'],
  },
  {
    name: 'CS Core',
    accent: 'text-[#1fd8a0] border-[#1fd8a0]/60',
    keywords: ['data structures', 'algorithms', 'system design', 'hnsw', 'kd-tree', 'dbms', 'os', 'cn', 'oop', 'dsa'],
  },
];

const DEFAULT_SKILLS = [
  'Python', 'Java 17', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS',
  'FastAPI', 'React', 'Node.js', 'Express.js', 'PyTorch',
  'LangChain', 'RAG Pipelines', 'AI Agents', 'YOLOv8', 'EfficientNet-B0', 'BiGRU',
  'NLP & LLMs', 'Document Parsing', 'Video Processing', 'Ollama',
  'PostgreSQL', 'MongoDB', 'Docker', 'REST APIs', 'JWT', 'Web Scraping',
  'Tailwind CSS', 'Git & GitHub', 'Linux', 'Vercel',
  'Data Structures', 'Algorithms', 'System Design', 'HNSW & KD-Tree', 'Vector Databases',
];

const BORDER_COLORS = [
  'border-[#ffb454]/75 text-[#ffb454]',
  'border-[#4aa8ff]/75 text-[#4aa8ff]',
  'border-[#1fd8a0]/75 text-[#1fd8a0]',
];

function classifySkill(skill) {
  const s = skill.toLowerCase();
  for (const cat of CATEGORY_META) {
    if (cat.keywords.some((kw) => s === kw || s.includes(kw))) {
      return cat.name;
    }
  }
  return 'CS Core';
}

function matchesText(haystack, skill) {
  if (!haystack) return false;
  const h = haystack.toLowerCase();
  const s = skill.toLowerCase();
  const firstToken = s.split(/[\s&/]+/)[0];
  return h.includes(s) || (firstToken.length >= 3 && h.includes(firstToken));
}

export default function SkillsSection({ profile, projects = [], experiences = [], onSelectProject }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [radius, setRadius] = useState(195);
  const [rot, setRot] = useState({ ax: 0.22, ay: 0 });
  const velRef = useRef({ vx: 0.0018, vy: 0.0042 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const allSkills = useMemo(() => {
    const fromProfile = (profile?.skills || []).flatMap((g) => g.items || []);
    const unique = Array.from(new Set(fromProfile.length > 0 ? fromProfile : DEFAULT_SKILLS));
    return unique.map((name, i) => ({
      name,
      category: classifySkill(name),
      colorClass: BORDER_COLORS[i % 3],
    }));
  }, [profile]);

  const categories = useMemo(
    () =>
      CATEGORY_META.map((cat) => ({
        ...cat,
        items: allSkills.filter((s) => s.category === cat.name),
      })),
    [allSkills]
  );

  // Fibonacci sphere points
  const points = useMemo(() => {
    const n = allSkills.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return allSkills.map((skill, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...skill,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }, [allSkills]);

  // Responsive radius (~70vh on desktop, compact on tablets/phones)
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      const vh = window.innerHeight;
      if (w < 420) setRadius(104);
      else if (w < 640) setRadius(128);
      else if (w < 1024) setRadius(160);
      else setRadius(Math.min(230, Math.max(165, Math.round(vh * 0.27))));
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView) return;
    let rafId = null;
    const tick = () => {
      if (!dragRef.current.active) {
        setRot((prev) => ({
          ax: prev.ax + velRef.current.vx,
          ay: prev.ay + velRef.current.vy,
        }));
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, reducedMotion]);

  const onPointerDown = (e) => {
    if (reducedMotion || e.target.closest('button')) return;
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active || reducedMotion) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    velRef.current = { vx: dy * 0.0005, vy: dx * 0.0005 };
    setRot((prev) => ({ ax: prev.ax + dy * 0.005, ay: prev.ay + dx * 0.005 }));
  };

  const onPointerUp = (e) => {
    dragRef.current.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  // Real matching projects & experiences for the selected skill
  const matchedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return projects.filter((p) => {
      const stackText = (p.techStack || []).join(' ');
      return (
        matchesText(stackText, selectedSkill) ||
        matchesText(p.tagline, selectedSkill) ||
        matchesText(p.description, selectedSkill)
      );
    });
  }, [selectedSkill, projects]);

  const matchedExperiences = useMemo(() => {
    if (!selectedSkill) return [];
    return experiences.filter((exp) => {
      const blob = [
        exp.role,
        exp.company,
        exp.summary,
        ...(exp.highlights || []),
        ...(exp.technologies || []),
      ].join(' ');
      return matchesText(blob, selectedSkill);
    });
  }, [selectedSkill, experiences]);

  const activeCategoryObj = categories.find((c) => c.name === selectedCategory);
  const featuredProjects = projects.slice(0, 3);

  const sphereBoxSize = Math.round(radius * 2 + 54);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="w-full overflow-hidden border-b border-slate-800/60 bg-[#080b12] py-16 sm:py-20 px-5 sm:px-8 lg:pl-10 lg:pr-16"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-10 lg:flex-row lg:items-center lg:gap-6">
        {/* LEFT (~22%): Heading + Category buttons with counts */}
        <div className="w-full lg:w-[22%] shrink-0 space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
            Skills
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat.name && !selectedSkill;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => {
                    setSelectedSkill(null);
                    setSelectedCategory((prev) => (prev === cat.name ? null : cat.name));
                  }}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#1fd8a0]/70 bg-[#1fd8a0]/10 text-slate-50'
                      : 'border-slate-800 bg-[#0D121C]/80 text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    {cat.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CENTER (~50%): Enlarged rotating skill sphere with dashed tilted orbit + slowly spinning outer ring */}
        <div className="flex w-full lg:w-[50%] items-center justify-center lg:min-h-[70vh]">
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerUp}
            style={{ width: `${sphereBoxSize}px`, height: `${sphereBoxSize}px` }}
            className="relative flex max-w-full touch-none select-none items-center justify-center cursor-grab active:cursor-grabbing"
          >
            {/* Slowly spinning outer ring */}
            <div
              className={`pointer-events-none absolute inset-0 rounded-full border border-emerald-500/20 shadow-[0_0_60px_rgba(31,216,160,0.08)] ${
                reducedMotion ? '' : 'animate-spin [animation-duration:42s]'
              }`}
              style={{
                background: 'radial-gradient(circle, rgba(31,216,160,0.03) 0%, transparent 70%)',
              }}
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#1fd8a0]/70" />
            </div>

            {/* Dashed tilted orbit ring */}
            <div
              className="pointer-events-none absolute inset-[-6%] rounded-full border border-dashed border-[#4aa8ff]/35"
              style={{ transform: 'rotate(-22deg) scaleY(0.38)' }}
            />

            {/* 3D Skill Tags */}
            {points.map((pt) => {
              const cosY = Math.cos(rot.ay);
              const sinY = Math.sin(rot.ay);
              const x1 = pt.x * cosY - pt.z * sinY;
              const z1 = pt.x * sinY + pt.z * cosY;

              const cosX = Math.cos(rot.ax);
              const sinX = Math.sin(rot.ax);
              const y2 = pt.y * cosX - z1 * sinX;
              const z2 = pt.y * sinX + z1 * cosX;

              const depth = (z2 + 1) / 2;
              const isHighlighted = selectedSkill
                ? pt.name === selectedSkill
                : selectedCategory
                ? pt.category === selectedCategory
                : true;
              const scale = (0.68 + depth * 0.44) * (selectedSkill === pt.name ? 1.15 : 1);
              const opacity = isHighlighted ? 0.3 + depth * 0.7 : 0.14;

              return (
                <button
                  key={pt.name}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSkill((prev) => (prev === pt.name ? null : pt.name));
                  }}
                  style={{
                    transform: `translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${scale})`,
                    opacity,
                    zIndex: Math.round(depth * 100) + (selectedSkill === pt.name ? 50 : 0),
                  }}
                  className={`absolute cursor-pointer whitespace-nowrap rounded-full border bg-[#080b12]/90 px-2.5 py-0.5 text-[10px] sm:px-3 sm:py-1 font-mono sm:text-xs font-medium transition-opacity duration-300 hover:opacity-100 ${
                    selectedSkill === pt.name
                      ? 'border-white text-white shadow-[0_0_16px_rgba(255,255,255,0.25)]'
                      : pt.colorClass
                  }`}
                >
                  {pt.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT (~28%): Glass Details Panel with Colored Border */}
        <div className="w-full lg:w-[28%] shrink-0">
          <div className="rounded-2xl border border-[#1fd8a0]/40 bg-[#0D121C]/75 p-5 sm:p-6 backdrop-blur-md shadow-[0_18px_50px_rgba(0,0,0,0.45)] space-y-5">
            {(selectedSkill || selectedCategory) && (
              <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1fd8a0]">
                    {selectedSkill ? 'Skill Details' : 'Category'}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-50">
                    {selectedSkill || selectedCategory}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSkill(null);
                    setSelectedCategory(null);
                  }}
                  aria-label="Clear selection"
                  className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Case 1: Specific skill selected -> show real matching projects & roles */}
            {selectedSkill && (
              <div className="space-y-4">
                <div>
                  <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#ffb454]">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    <span>Projects ({matchedProjects.length})</span>
                  </p>
                  {matchedProjects.length > 0 ? (
                    <div className="space-y-2">
                      {matchedProjects.map((p) => (
                        <button
                          key={p.repoName}
                          type="button"
                          onClick={() => onSelectProject?.(p)}
                          className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-800 bg-[#080B11]/80 px-3 py-2 text-left text-sm text-slate-200 hover:border-[#ffb454]/60"
                        >
                          <span className="truncate">{p.curatedTitle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#ffb454]" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400">No linked projects listed for this skill.</p>
                  )}
                </div>

                <div>
                  <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#4aa8ff]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>Roles ({matchedExperiences.length})</span>
                  </p>
                  {matchedExperiences.length > 0 ? (
                    <div className="space-y-2">
                      {matchedExperiences.map((exp, idx) => (
                        <div
                          key={`${exp.company}-${idx}`}
                          className="rounded-xl border border-slate-800 bg-[#080B11]/80 px-3 py-2"
                        >
                          <p className="text-sm font-medium text-slate-100">{exp.role}</p>
                          <p className="text-xs text-slate-400">{exp.company}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400">No linked roles listed for this skill.</p>
                  )}
                </div>
              </div>
            )}

            {/* Case 2: Category selected -> list its skills */}
            {!selectedSkill && activeCategoryObj && (
              <div className="flex flex-wrap gap-2">
                {activeCategoryObj.items.map((sk) => (
                  <button
                    key={sk.name}
                    type="button"
                    onClick={() => setSelectedSkill(sk.name)}
                    className={`cursor-pointer rounded-full border bg-[#080B11]/90 px-3 py-1 font-mono text-xs transition-colors hover:border-white hover:text-white ${sk.colorClass}`}
                  >
                    {sk.name}
                  </button>
                ))}
              </div>
            )}

            {/* Case 3: Nothing selected -> featured projects & internships */}
            {!selectedSkill && !activeCategoryObj && (
              <div className="space-y-5">
                <div>
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#ffb454]">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    <span>Featured Projects</span>
                  </p>
                  <div className="space-y-2">
                    {featuredProjects.map((p) => (
                      <button
                        key={p.repoName}
                        type="button"
                        onClick={() => onSelectProject?.(p)}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-800 bg-[#080B11]/80 px-3 py-2 text-left transition-colors hover:border-[#ffb454]/60"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-100">{p.curatedTitle}</p>
                          <p className="truncate text-[11px] text-slate-400">{p.category}</p>
                        </div>
                        <ArrowUpRight className="ml-2 h-3.5 w-3.5 shrink-0 text-[#ffb454]" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#4aa8ff]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>Internships</span>
                  </p>
                  <div className="space-y-2">
                    {experiences.slice(0, 3).map((exp, idx) => (
                      <div
                        key={`${exp.company}-${idx}`}
                        className="rounded-xl border border-slate-800 bg-[#080B11]/80 px-3 py-2"
                      >
                        <p className="text-sm font-medium text-slate-100">{exp.role}</p>
                        <p className="text-xs text-slate-400">
                          {exp.company}
                          {exp.duration ? ` · ${exp.duration}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
