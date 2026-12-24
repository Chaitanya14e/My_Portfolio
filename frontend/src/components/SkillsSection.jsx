import { Cpu, Layers } from 'lucide-react';

const CORE_SKILLS = [
  'Python',
  'Java 17',
  'JavaScript',
  'TypeScript',
  'FastAPI',
  'React',
  'Node.js',
  'Express.js',
  'PyTorch',
  'LangChain',
  'RAG Pipelines',
  'PostgreSQL',
  'MongoDB',
  'Docker',
];

const OTHER_SKILLS = [
  'Data Structures',
  'Algorithms',
  'System Design',
  'HNSW & KD-Tree',
  'Vector Databases',
  'REST APIs',
  'YOLOv8',
  'Computer Vision',
  'NLP & LLMs',
  'Git & GitHub',
  'Tailwind CSS',
  'Linux',
  'Problem Solving',
];

function MarqueeRow({ items, duration = '32s' }) {
  const repeated = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className="flex w-max gap-3 animate-marquee-rtl hover:[animation-play-state:paused]"
        style={{ animationDuration: duration }}
      >
        {repeated.map((skill, idx) => (
          <span
            key={`${skill}-${idx}`}
            className="shrink-0 rounded-xl border border-slate-800/90 bg-[#0E131D] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#E2A856]/60 hover:text-[#E2A856]"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SkillsSection({ profile }) {
  const profileSkills = (profile?.skills || []).flatMap((g) => g.items || []);
  const coreList = profileSkills.length > 0 ? profileSkills : CORE_SKILLS;

  return (
    <section id="skills" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#E2A856] mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Toolkit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
            Skills
          </h2>
        </div>

        <div className="space-y-8">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#E2A856]">
              <Cpu className="w-3.5 h-3.5" />
              <span>Core Stack &amp; Engineering</span>
            </div>
            <MarqueeRow items={coreList} duration="34s" />
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
              <Layers className="w-3.5 h-3.5" />
              <span>Data Structures, CS &amp; Other Skills</span>
            </div>
            <MarqueeRow items={OTHER_SKILLS} duration="28s" />
          </div>
        </div>
      </div>
    </section>
  );
}
