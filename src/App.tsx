import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudyPlanner from './components/StudyPlanner';
import PlacementPrep from './components/PlacementPrep';
import Events from './components/Events';
import Analytics from './components/Analytics';
import AIAssistant from './components/AIAssistant';
import Guide from './components/Guide';
import FloatingObjects from './components/FloatingObjects';
import { useLocalStorage } from './hooks/useLocalStorage';
import { defaultSubjects, defaultCompanies, defaultEvents, defaultSemesters } from './data/sampleData';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [showHero, setShowHero] = useState(true);
  const [subjects, setSubjects] = useLocalStorage('ciq_subjects', defaultSubjects);
  const [companies, setCompanies] = useLocalStorage('ciq_companies', defaultCompanies);
  const [events, setEvents] = useLocalStorage('ciq_events', defaultEvents);
  const [semesters, setSemesters] = useLocalStorage('ciq_semesters', defaultSemesters);

  const navigate = (id: string) => {
    setPage(id);
    setShowHero(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.1)',
          },
        }}
      />

      {/* ── Hero overlay ── */}
      {showHero && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: '#0a0a0a',
            zIndex: 50,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <div className="grid-floor" />
          <FloatingObjects />

          <div
            style={{
              position: 'relative',
              zIndex: 1,
              textAlign: 'center',
              padding: '0 24px',
              animation: 'heroFadeUp 0.8s ease-out forwards',
            }}
          >
            <h1
              className="heading-xl"
              style={{ color: 'white', margin: '0 0 16px' }}
            >
              Study Smarter.<br />Score Higher.
            </h1>
            <p style={{ color: '#888', fontSize: 18, marginTop: 16, marginBottom: 40 }}>
              Your AI-powered campus productivity hub
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                className="btn-primary"
                onClick={() => setShowHero(false)}
              >
                Get Started →
              </button>
              <button
                className="btn-ghost"
                onClick={() => { setPage('guide'); setShowHero(false); }}
              >
                Watch Guide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── App shell ── */}
      {!showHero && (
        <>
          <Sidebar active={page} onNavigate={navigate} />
          <main className="ml-64 p-8">
            <div className="max-w-5xl mx-auto">
              {page === 'dashboard'  && <Dashboard  subjects={subjects} events={events} semesters={semesters} onNavigate={navigate} />}
              {page === 'study'      && <StudyPlanner subjects={subjects} setSubjects={setSubjects} />}
              {page === 'placement'  && <PlacementPrep companies={companies} setCompanies={setCompanies} />}
              {page === 'events'     && <Events events={events} setEvents={setEvents} />}
              {page === 'analytics'  && <Analytics semesters={semesters} setSemesters={setSemesters} />}
              {page === 'ai'         && <AIAssistant />}
              {page === 'guide'      && <Guide />}
            </div>
          </main>
        </>
      )}
    </div>
  );
}
