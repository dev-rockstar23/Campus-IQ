import React from 'react';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import type { Subject, Topic } from '../types';

interface Props { subjects: Subject[]; setSubjects: (s: Subject[]) => void; }

export default function StudyPlanner({ subjects, setSubjects }: Props) {
  const [showModal, setShowModal] = useState(false);
  const [newSubject, setNewSubject] = useState({ name: '', examDate: '', topics: '' });

  const toggleTopic = (sId: string, tId: string) => {
    setSubjects(subjects.map(s =>
      s.id === sId ? { ...s, topics: s.topics.map(t => t.id === tId ? { ...t, done: !t.done } : t) } : s
    ));
  };

  const closeModal = () => { setShowModal(false); setNewSubject({ name: '', examDate: '', topics: '' }); };

  const handleAdd = () => {
    if (!newSubject.name || !newSubject.examDate) { toast.error('Fill name and exam date'); return; }
    const topicList: Topic[] = newSubject.topics.split(',').filter(t => t.trim()).map((t, i) => ({ id: `${Date.now()}-${i}`, name: t.trim(), done: false }));
    const colors = ['#06b6d4', '#3b82f6', '#8b5cf6', '#f59e0b', '#10b981'];
    const subj: Subject = { id: Date.now().toString(), name: newSubject.name, examDate: newSubject.examDate, topics: topicList, color: colors[subjects.length % colors.length] };
    setSubjects([...subjects, subj]);
    closeModal();
    toast.success('Subject added! 📚');
  };

  const getDaysLeft = (date: string) => {
    return Math.ceil((new Date(date).getTime() - Date.now()) / (1000 * 3600 * 24));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">📚 Study Planner</h1>
        <button onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl font-semibold text-white"
          style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6)' }}>
          + Add Subject
        </button>
      </div>

      <div className="grid gap-4">
        {subjects.map(subj => {
          const done = subj.topics.filter(t => t.done).length;
          const pct = subj.topics.length > 0 ? Math.round((done / subj.topics.length) * 100) : 0;
          const days = getDaysLeft(subj.examDate);
          return (
            <div key={subj.id} className="glass p-6 rounded-2xl card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">{subj.name}</h3>
                <span className="text-sm px-3 py-1 rounded-full" style={{ background: days < 7 ? '#ef444433' : '#06b6d422', color: days < 7 ? '#ef4444' : '#06b6d4' }}>
                  {days > 0 ? `${days} days left` : days === 0 ? 'Today!' : 'Past'}
                </span>
              </div>
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">{done}/{subj.topics.length} topics done</span>
                  <span style={{ color: subj.color }}>{pct}%</span>
                </div>
                <div className="h-2 rounded-full" style={{ background: 'rgba(51,65,85,0.8)' }}>
                  <div className="h-2 rounded-full progress-fill" style={{ '--progress': `${pct}%`, background: subj.color } as React.CSSProperties} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {subj.topics.map(t => (
                  <label key={t.id} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-slate-700/30 transition-colors">
                    <input type="checkbox" checked={t.done} onChange={() => toggleTopic(subj.id, t.id)}
                      className="w-4 h-4 rounded" style={{ accentColor: subj.color }} />
                    <span className={`text-sm ${t.done ? 'line-through text-slate-500' : 'text-slate-300'}`}>{t.name}</span>
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Subject Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div className="glass p-6 rounded-2xl w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-white mb-4">Add New Subject</h2>
            <div className="space-y-3">
              <input placeholder="Subject name" value={newSubject.name} onChange={e => setNewSubject({ ...newSubject, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 outline-none"
                style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }} />
              <input type="date" value={newSubject.examDate} onChange={e => setNewSubject({ ...newSubject, examDate: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-white outline-none"
                style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)', colorScheme: 'dark' }} />
              <input placeholder="Topics (comma separated)" value={newSubject.topics} onChange={e => setNewSubject({ ...newSubject, topics: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-500 outline-none"
                style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }} />
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={handleAdd} className="flex-1 py-3 rounded-xl font-semibold text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6)' }}>Add Subject</button>
              <button onClick={closeModal} className="flex-1 py-3 rounded-xl font-semibold text-slate-400" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
