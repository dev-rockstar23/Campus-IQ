import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { Calendar } from 'lucide-react';
import { EmptyState } from './EmptyState';
import type { Event } from '../types';

const CATEGORIES = ['all', 'hackathon', 'workshop', 'fest', 'seminar', 'other'];
const CAT_COLORS: Record<string, string> = {
  hackathon: '#f59e0b', workshop: '#06b6d4', fest: '#8b5cf6',
  seminar: '#f97316', other: '#888', all: '#ccc',
};
const CAT_EMOJI: Record<string, string> = {
  hackathon: '🏆', workshop: '🛠️', fest: '🎉', seminar: '🎓', other: '📌',
};

function Countdown({ date }: { date: string }) {
  const [timeLeft, setTimeLeft] = useState('');
  useEffect(() => {
    const update = () => {
      const diff = new Date(date).getTime() - Date.now();
      if (diff <= 0) { setTimeLeft('Started!'); return; }
      const d = Math.floor(diff / (1000 * 3600 * 24));
      const h = Math.floor((diff % (1000 * 3600 * 24)) / (1000 * 3600));
      const m = Math.floor((diff % (1000 * 3600)) / (1000 * 60));
      setTimeLeft(`${d}d ${h}h ${m}m`);
    };
    update();
    const t = setInterval(update, 60000);
    return () => clearInterval(t);
  }, [date]);
  return <span style={{ fontSize: 12, fontFamily: 'monospace', color: '#f97316' }}>⏱ {timeLeft}</span>;
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '12px 16px', borderRadius: 10,
  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
  color: 'white', outline: 'none', fontSize: 14, boxSizing: 'border-box',
};

interface Props { events: Event[]; setEvents: (e: Event[]) => void; }

export default function Events({ events, setEvents }: Props) {
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', date: '', category: 'hackathon', description: '' });

  const filtered = filter === 'all' ? events : events.filter(e => e.category === filter);

  const toggleRSVP = (id: string) => {
    const ev = events.find(e => e.id === id);
    setEvents(events.map(e => e.id === id ? { ...e, rsvp: !e.rsvp } : e));
    toast.success(ev?.rsvp ? 'RSVP cancelled' : 'RSVP confirmed! 🎉');
  };

  const addEvent = () => {
    if (!form.title || !form.date) { toast.error('Fill title and date'); return; }
    const ev: Event = {
      id: Date.now().toString(), title: form.title, date: form.date,
      category: form.category as Event['category'], description: form.description, rsvp: false,
    };
    setEvents([...events, ev]);
    setShowModal(false);
    setForm({ title: '', date: '', category: 'hackathon', description: '' });
    toast.success('Event added! 📅');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: 'white' }}>Campus Events</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ Add Event</button>
      </div>

      {/* Filter pills */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)} style={{
            padding: '6px 16px', borderRadius: 100, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s',
            textTransform: 'capitalize',
            background: filter === cat ? CAT_COLORS[cat] + '33' : 'rgba(255,255,255,0.05)',
            color: filter === cat ? CAT_COLORS[cat] : '#888',
            border: `1px solid ${filter === cat ? CAT_COLORS[cat] + '66' : 'rgba(255,255,255,0.08)'}`,
          }}>{cat}</button>
        ))}
      </div>

      {/* Events grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<Calendar size={40} />}
          message={events.length === 0 ? 'No events yet. Add your first campus event.' : 'No events in this category.'}
          onAdd={events.length === 0 ? () => setShowModal(true) : undefined}
          addLabel="+ Add Event"
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {filtered.map((ev, idx) => (
            <motion.div key={ev.id} className="card"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }} style={{ padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{
                  fontSize: 12, padding: '3px 10px', borderRadius: 100, textTransform: 'capitalize',
                  background: CAT_COLORS[ev.category] + '22', color: CAT_COLORS[ev.category],
                }}>
                  {CAT_EMOJI[ev.category]} {ev.category}
                </span>
                <Countdown date={ev.date} />
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 700, color: 'white' }}>{ev.title}</h3>
              <p style={{ margin: '0 0 16px', fontSize: 13, color: '#888', lineHeight: 1.6 }}>{ev.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: '#666' }}>
                  📆 {new Date(ev.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                <button onClick={() => toggleRSVP(ev.id)} style={{
                  padding: '7px 16px', borderRadius: 100, fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                  background: ev.rsvp ? 'rgba(16,185,129,0.15)' : 'rgba(249,115,22,0.1)',
                  color: ev.rsvp ? '#10b981' : '#f97316',
                  border: `1px solid ${ev.rsvp ? '#10b98144' : '#f9731644'}`,
                }}>
                  {ev.rsvp ? '✅ RSVPed' : 'RSVP'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.75)' }}>
          <div className="card" style={{ padding: 28, width: '100%', maxWidth: 440, margin: '0 16px' }}>
            <h2 style={{ margin: '0 0 20px', color: 'white', fontSize: 20, fontWeight: 700 }}>Add New Event</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input placeholder="Event title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={inputStyle} />
              <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={{ ...inputStyle, colorScheme: 'dark' }} />
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={inputStyle}>
                {['hackathon', 'workshop', 'fest', 'seminar', 'other'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                rows={3} style={{ ...inputStyle, resize: 'none' }} />
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button className="btn-primary" onClick={addEvent} style={{ flex: 1, borderRadius: 10 }}>Add Event</button>
              <button className="btn-ghost" onClick={() => setShowModal(false)} style={{ flex: 1, borderRadius: 10 }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
