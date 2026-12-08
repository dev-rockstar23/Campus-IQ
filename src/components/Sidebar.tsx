import {
  LayoutDashboard,
  BookOpen,
  Briefcase,
  Calendar,
  BarChart2,
  Bot,
  HelpCircle,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',      icon: LayoutDashboard },
  { id: 'study',     label: 'Study Planner',  icon: BookOpen         },
  { id: 'placement', label: 'Placement Prep', icon: Briefcase        },
  { id: 'events',    label: 'Events',         icon: Calendar         },
  { id: 'analytics', label: 'Analytics',      icon: BarChart2        },
  { id: 'ai',        label: 'AI Assistant',   icon: Bot              },
  { id: 'guide',     label: 'Guide',          icon: HelpCircle       },
];

interface Props {
  active: string;
  onNavigate: (id: string) => void;
}

export default function Sidebar({ active, onNavigate }: Props) {
  return (
    <aside
      className="fixed left-0 top-0 h-full w-64 z-20"
      style={{
        background: '#0a0a0a',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Logo */}
      <div className="p-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <span style={{ fontSize: 20, fontWeight: 700, color: 'white', letterSpacing: '-0.5px' }}>
          ⬡ CampusIQ
        </span>
      </div>

      {/* Nav */}
      <nav className="p-4" style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 14px',
                borderRadius: 10,
                textAlign: 'left',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                background: isActive ? 'rgba(249,115,22,0.08)' : 'transparent',
                color: isActive ? '#f97316' : '#888',
                borderLeft: isActive ? '3px solid #f97316' : '3px solid transparent',
                fontWeight: 500,
                fontSize: 14,
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                }
              }}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom user badge */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: 16,
          right: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: '#222',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            flexShrink: 0,
          }}
        >
          🎓
        </div>
        <div>
          <div style={{ color: 'white', fontSize: 13, fontWeight: 600 }}>Student</div>
          <div style={{ color: '#555', fontSize: 11 }}>CampusIQ</div>
        </div>
      </div>
    </aside>
  );
}
