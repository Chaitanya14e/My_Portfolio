import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FileText, Menu, MessageSquareText, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', hash: '#about' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Projects', hash: '#projects' },
  { label: 'GitHub', hash: '#github' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Credentials', hash: '#credentials' },
  { label: 'Contact', hash: '#contact' },
];

export default function Navbar({ onOpenResume, onOpenChat }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionClick = (hash) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080B11]/85 backdrop-blur-xl border-b border-slate-800/70'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-lg bg-[#E2A856]/15 border border-[#E2A856]/40 flex items-center justify-center font-mono text-xs font-medium text-[#E2A856] group-hover:bg-[#E2A856] group-hover:text-[#080B11] transition-colors">
            CA
          </span>
          <span className="font-medium tracking-tight text-slate-100 text-sm sm:text-base">
            Chaitanya Arora
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm text-slate-400">
          {NAV_LINKS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleSectionClick(item.hash)}
              className="hover:text-slate-100 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/projects"
            className={`transition-colors ${
              location.pathname === '/projects' ? 'text-[#E2A856]' : 'hover:text-slate-100'
            }`}
          >
            Archive
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900/70 hover:border-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#E2A856]" />
            Resume
          </button>
          <button
            type="button"
            onClick={onOpenChat}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#E2A856] hover:bg-[#eab86f] text-[#080B11] text-xs font-semibold transition-colors cursor-pointer"
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            Ask AI
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800/60"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0D111A]/95 backdrop-blur-xl border-b border-slate-800 px-5 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleSectionClick(item.hash)}
                className="text-left py-2 px-3 rounded-lg text-sm text-slate-300 hover:bg-slate-800/70"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/projects"
              onClick={() => setMobileOpen(false)}
              className="text-left py-2 px-3 rounded-lg text-sm text-[#E2A856] hover:bg-slate-800/70"
            >
              Archive
            </Link>
          </div>
          <div className="flex gap-2 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2 rounded-lg border border-slate-700 text-xs font-medium text-slate-200"
            >
              View Resume
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenChat();
              }}
              className="flex-1 py-2 rounded-lg bg-[#E2A856] text-[#080B11] text-xs font-semibold"
            >
              Ask AI Assistant
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
