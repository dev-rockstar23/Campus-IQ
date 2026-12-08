import { BookOpen, BarChart2, Calendar, BrainCircuit, MessageCircle, LayoutDashboard } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'study', label: 'Study Planner', icon: BookOpen },
  { id: 'placement', label: 'Placement Prep', icon: BrainCircuit },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'ai', label: 'AI Assistant', icon: MessageCircle },
];

interface Props { active: string; onNavigate: (id: string) => void; }

export default function Sidebar({ active, onNavigate }: Props) {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 z-20" style={{background: 'rgba(15,23,42,0.95)', borderRight: '1px solid rgba(99,179,237,0.1)'}}>
      <div className="p-6 border-b" style={{borderColor: 'rgba(99,179,237,0.1)'}}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background: 'linear-gradient(135deg,#06b6d4,#3b82f6)'}}>
            <BrainCircuit size={18} className="text-white" />
          </div>
          <span className="text-xl font-bold" style={{background: 'linear-gradient(90deg,#06b6d4,#3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>CampusIQ</span>
        </div>
      </div>
      <nav className="p-4 space-y-1">
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200"
              style={{background: isActive ? 'linear-gradient(135deg,rgba(6,182,212,0.2),rgba(59,130,246,0.2))' : 'transparent',
                color: isActive ? '#06b6d4' : '#94a3b8',
                border: isActive ? '1px solid rgba(6,182,212,0.3)' : '1px solid transparent',}}
            >
              <Icon size={18} />
              <span className="font-medium">{item.label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{background: '#06b6d4'}} />}
            </button>
          );
        })}
      </nav>
      <div className="absolute bottom-6 left-4 right-4">
        <div className="glass p-3 rounded-xl">
          <p className="text-xs text-slate-400">🎓 Study Streak</p>
          <p className="text-lg font-bold text-cyan-400">7 days 🔥</p>
        </div>
      </div>
    </aside>
  );
}
