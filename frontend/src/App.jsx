import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { fetchPortfolioBootstrap, readCachedPortfolio } from './lib/api';
import Navbar from './components/Navbar';
import AmbientBackground from './components/AmbientBackground';
import GlowingCursor from './components/GlowingCursor';
import LoadingScreen from './components/LoadingScreen';
import DocumentModal from './components/DocumentModal';
import ProjectModal from './components/ProjectModal';
import ChatbotWidget from './components/ChatbotWidget';
import HomePage from './pages/HomePage';
const ProjectsArchivePage = lazy(() => import('./pages/ProjectsArchivePage'));

const emptyPortfolio = {
  profile: null,
  experiences: [],
  projects: [],
  certifications: [],
  githubStats: null,
};

export default function App() {
  const [data, setData] = useState(() => readCachedPortfolio() || emptyPortfolio);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [previewDoc, setPreviewDoc] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  const loadPortfolio = useCallback((signal) => fetchPortfolioBootstrap({ signal })
    .then((payload) => {
      if (signal?.aborted) return;
      setData(payload);
      setError('');
    })
    .catch(() => {
      if (!signal?.aborted) setError('Some portfolio details are temporarily unavailable.');
    })
    .finally(() => {
      if (!signal?.aborted) setLoading(false);
    }), []);

  function refreshPortfolio() {
    setLoading(true);
    setError('');
    return loadPortfolio();
  }

  useEffect(() => {
    const controller = new AbortController();
    loadPortfolio(controller.signal);
    return () => controller.abort();
  }, [loadPortfolio]);

  const handleOpenResume = () => setPreviewDoc({ kind: 'resume' });
  const activeDocument = previewDoc?.kind === 'resume'
    ? {
      ...data.profile?.resume,
      title: 'Chaitanya Arora — Resume',
      subtitle: 'B.Tech CSE · Amity University, Noida',
      loading,
    }
    : previewDoc;

  return (
    <BrowserRouter>
      <div className="min-h-screen relative text-slate-100">
        {showIntro && <LoadingScreen onComplete={() => setShowIntro(false)} />}
        <GlowingCursor />
        <AmbientBackground />
        <Navbar
          onOpenResume={handleOpenResume}
          onOpenChat={() => setChatOpen(true)}
        />

        {error && (
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-20">
            <div role="status" className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 px-4 py-3 text-sm text-slate-300">
              {error}
              <button type="button" className="cursor-pointer text-[#E2A856] underline" onClick={refreshPortfolio}>Retry</button>
            </div>
          </div>
        )}

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                data={data}
                loading={loading}
                onOpenResume={handleOpenResume}
                onOpenChat={() => setChatOpen(true)}
                onPreviewDoc={setPreviewDoc}
                onSelectProject={setSelectedProject}
              />
            }
          />
          <Route
            path="/projects"
            element={
              <Suspense fallback={<p role="status" className="px-5 pt-24">Loading projects…</p>}>
                <ProjectsArchivePage
                  projects={data.projects}
                  loading={loading}
                  onRefresh={refreshPortfolio}
                />
              </Suspense>
            }
          />
        </Routes>

        {activeDocument && <DocumentModal doc={activeDocument} onClose={() => setPreviewDoc(null)} />}
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
        <ChatbotWidget isOpen={chatOpen} onToggle={setChatOpen} />
      </div>
    </BrowserRouter>
  );
}
