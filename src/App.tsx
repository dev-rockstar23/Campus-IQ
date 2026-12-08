import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudyPlanner from './components/StudyPlanner';
import PlacementPrep from './components/PlacementPrep';
import Events from './components/Events';
import Analytics from './components/Analytics';
import AIAssistant from './components/AIAssistant';
import { useLocalStorage } from './hooks/useLocalStorage';
import { defaultSubjects, defaultCompanies, defaultEvents, defaultSemesters } from './data/sampleData';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [subjects, setSubjects] = useLocalStorage('ciq_subjects', defaultSubjects);
  const [companies, setCompanies] = useLocalStorage('ciq_companies', defaultCompanies);
  const [events, setEvents] = useLocalStorage('ciq_events', defaultEvents);
  const [semesters, setSemesters] = useLocalStorage('ciq_semesters', defaultSemesters);

  return (
    <div className="min-h-screen" style={{ background: '#0f172a' }}>
      <Toaster position="top-right" toastOptions={{ style: { background: '#1e293b', color: '#e2e8f0', border: '1px solid rgba(99,179,237,0.2)' } }} />
      <Sidebar active={page} onNavigate={setPage} />
      <main className="ml-64 p-8">
        <div className="max-w-5xl mx-auto">
          {page === 'dashboard' && <Dashboard subjects={subjects} events={events} semesters={semesters} onNavigate={setPage} />}
          {page === 'study' && <StudyPlanner subjects={subjects} setSubjects={setSubjects} />}
          {page === 'placement' && <PlacementPrep companies={companies} setCompanies={setCompanies} />}
          {page === 'events' && <Events events={events} setEvents={setEvents} />}
          {page === 'analytics' && <Analytics semesters={semesters} setSemesters={setSemesters} />}
          {page === 'ai' && <AIAssistant />}
        </div>
      </main>
    </div>
  );
}
