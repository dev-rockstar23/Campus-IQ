import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import type { Event } from '../types';

const CATEGORIES = ['all', 'hackathon', 'workshop', 'fest', 'seminar', 'other'];
const CAT_COLORS: Record<string, string> = { hackathon: '#f59e0b', workshop: '#06b6d4', fest: '#8b5cf6', seminar: '#3b82f6', other: '#94a3b8', all: '#e2e8f0' };
const CAT_EMOJI: Record<string, string> = { hackathon: '🏆', workshop: '🛠️', fest: '🎉', seminar: '🎓', other: '📌' };

function Countdown({ date }: { date: string }) {
  const [timeLeft, setTimeLeft] = useState('');
  useEffect(() => {
    const update = () => {
      const diff = new Date(date).getTime() - Date.now();
      if (diff <= 0) { setTimeLeft('Event started!'); return; }
      const d = Math.floor(diff / (1000 * 3600 * 24));
      const h = Math.floor((diff % (1000 * 3600 * 24)) / (1000 * 3600));
      const m = Math.floor((diff % (1000 * 3600)) / (1000 * 60));
      setTimeLeft(`${d}d ${h}h ${m}m`);
    };
    update();
    const t = setInterval(update, 60000);
    return () => clearInterval(t);
  }, [date]);
  return <span className="text-xs font-mono" style={{ color: '#f59e0b' }}>⏱ {timeLeft}</span>;
}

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
    const ev: Event = { id: Date.now().toString(), title: form.title, date: form.date, category: form.category as Event['category'], description: form.description, rsvp: false };
    setEvents([...events, ev]);
    setShowModal(false);
    setForm({ title: '', date: '', category: 'hackathon', description: '' });
    toast.success('Event added! 📅');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">📅 Campus Events</h1>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 rounded-xl font-semibold text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6)' }}>+ Add Event</button>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            className="px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all"
            style={{ background: filter === cat ? CAT_COLORS[cat] + '33' : 'rgba(30,41,59,0.8)', color: filter === cat ? CAT_COLORS[cat] : '#94a3b8', border: `1px solid ${filter === cat ? CAT_COLORS[cat] + '66' : 'rgba(99,179,237,0.2)'}` }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(ev => (
          <div key={ev.id} className="glass p-5 rounded-2xl card-hover">
            <div className="flex items-start justify-between mb-2">
              <div>
                <span className="text-2xl mr-2">{CAT_EMOJI[ev.category]}</span>
                <span className="text-xs px-2 py-1 rounded-full capitalize" style={{ background: CAT_COLORS[ev.category] + '22', color: CAT_COLORS[ev.category] }}>{ev.category}</span>
              </div>
              <Countdown date={ev.date} />
            </div>
            <h3 className="text-lg font-semibold text-white mt-2 mb-1">{ev.title}</h3>
            <p className="text-sm text-slate-400 mb-3">{ev.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">📆 {new Date(ev.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              <button onClick={() => toggleRSVP(ev.id)}
                className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                style={{ background: ev.rsvp ? 'rgba(16,185,129,0.2)' : 'rgba(6,182,212,0.2)', color: ev.rsvp ? '#10b981' : '#06b6d4', border: `1px solid ${ev.rsvp ? '#10b981' : '#06b6d4'}44` }}>
                {ev.rsvp ? '✅ RSVPed' : 'RSVP'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Event Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div className="glass p-6 rounded-2xl w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-white mb-4">Add New Event</h2>
            <div className="space-y-3">
              <input placeholder="Event title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 outline-none" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }} />
              <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="w-full px-4 py-3 rounded-xl text-white outline-none" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)', colorScheme: 'dark' }} />
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-3 rounded-xl text-white outline-none" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }}>
                {['hackathon', 'workshop', 'fest', 'seminar', 'other'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 outline-none resize-none" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }} />
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={addEvent} className="flex-1 py-3 rounded-xl font-semibold text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6)' }}>Add Event</button>
              <button onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-semibold text-slate-400" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
