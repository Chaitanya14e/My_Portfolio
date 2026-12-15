import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { fetchPortfolioBootstrap } from './lib/api';
import Navbar from './components/Navbar';
import AmbientBackground from './components/AmbientBackground';
import GlowingCursor from './components/GlowingCursor';
import Preloader from './components/Preloader';
import DocumentModal from './components/DocumentModal';
import ProjectModal from './components/ProjectModal';
import ChatbotWidget from './components/ChatbotWidget';
import HomePage from './pages/HomePage';
import ProjectsArchivePage from './pages/ProjectsArchivePage';

export default function App() {
  const [data, setData] = useState({
    profile: null,
    experiences: [],
    projects: [],
    certifications: [],
    githubStats: null,
  });
  const [loading, setLoading] = useState(true);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [error, setError] = useState('');
  const [previewDoc, setPreviewDoc] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);

  const loadPortfolio = useCallback(async () => {
    try {
      setError('');
      const payload = await fetchPortfolioBootstrap();
      setData(payload);
    } catch (err) {
      setError(err.message || 'Failed to load portfolio data from API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchPortfolioBootstrap()
      .then((payload) => {
        if (active) setData(payload);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load portfolio data from API.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleOpenResume = () => {
    const resume = data.profile?.resume;
    setPreviewDoc({
      title: 'Chaitanya Arora — Resume',
      subtitle: 'B.Tech CSE · Amity University, Noida',
      previewUrl: resume?.previewUrl || '',
    });
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen relative text-slate-100">
        {!preloaderDone && (
          <Preloader isReady={!loading} onComplete={() => setPreloaderDone(true)} />
        )}
        <GlowingCursor />
        <AmbientBackground />
        <Navbar
          onOpenResume={handleOpenResume}
          onOpenChat={() => setChatOpen(true)}
        />

        {error && (
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-20">
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-xs font-mono text-red-300">
              Backend connection notice: {error}
            </div>
          </div>
        )}

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                data={data}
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
              <ProjectsArchivePage
                projects={data.projects}
                onRefresh={loadPortfolio}
              />
            }
          />
        </Routes>

        <DocumentModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <ChatbotWidget isOpen={chatOpen} onToggle={setChatOpen} />
      </div>
    </BrowserRouter>
  );
}
