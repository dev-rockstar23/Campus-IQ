import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { BookOpen } from 'lucide-react';
import { EmptyState } from './EmptyState';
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
    const topicList: Topic[] = newSubject.topics.split(',').filter(t => t.trim()).map((t, i) => ({
      id: `${Date.now()}-${i}`, name: t.trim(), done: false,
    }));
    const colors = ['#f97316', '#06b6d4', '#8b5cf6', '#f59e0b', '#10b981'];
    const subj: Subject = {
      id: Date.now().toString(),
      name: newSubject.name,
      examDate: newSubject.examDate,
      topics: topicList,
      color: colors[subjects.length % colors.length],
    };
    setSubjects([...subjects, subj]);
    closeModal();
    toast.success('Subject added! 📚');
  };

  const getDaysLeft = (date: string) => Math.ceil((new Date(date).getTime() - Date.now()) / (1000 * 3600 * 24));

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: 10,
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'white',
    outline: 'none',
    fontSize: 14,
    boxSizing: 'border-box',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: 'white' }}>Study Planner</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ Add Subject</button>
      </div>

      {subjects.length === 0 ? (
        <EmptyState
          icon={<BookOpen size={48} />}
          message="No subjects yet. Add your first subject to start tracking."
          onAdd={() => setShowModal(true)}
          addLabel="+ Add Subject"
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {subjects.map((subj, idx) => {
            const done = subj.topics.filter(t => t.done).length;
            const pct = subj.topics.length > 0 ? Math.round((done / subj.topics.length) * 100) : 0;
            const days = getDaysLeft(subj.examDate);
            return (
              <motion.div
                key={subj.id}
                className="card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                style={{ padding: 24 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' }}>
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: 'white' }}>{subj.name}</h3>
                  <span
                    style={{
                      fontSize: 12,
                      padding: '4px 12px',
                      borderRadius: 100,
                      background: days < 7 ? 'rgba(239,68,68,0.15)' : 'rgba(249,115,22,0.1)',
                      color: days < 7 ? '#ef4444' : '#f97316',
                    }}
                  >
                    {days > 0 ? `${days}d left` : days === 0 ? 'Today!' : 'Past'}
                  </span>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#888', marginBottom: 8 }}>
                    <span>{done}/{subj.topics.length} topics</span>
                    <span style={{ color: '#f97316' }}>{pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                  {subj.topics.map(t => (
                    <label
                      key={t.id}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        cursor: 'pointer', padding: '8px 10px', borderRadius: 8,
                        background: 'rgba(255,255,255,0.03)',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={t.done}
                        onChange={() => toggleTopic(subj.id, t.id)}
                        style={{ accentColor: '#f97316', width: 15, height: 15 }}
                      />
                      <span style={{ fontSize: 13, color: t.done ? '#555' : '#ccc', textDecoration: t.done ? 'line-through' : 'none' }}>
                        {t.name}
                      </span>
                    </label>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.75)' }}>
          <div className="card" style={{ padding: 28, width: '100%', maxWidth: 440, margin: '0 16px' }}>
            <h2 style={{ margin: '0 0 20px', color: 'white', fontSize: 20, fontWeight: 700 }}>Add New Subject</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input placeholder="Subject name" value={newSubject.name} onChange={e => setNewSubject({ ...newSubject, name: e.target.value })} style={inputStyle} />
              <input type="date" value={newSubject.examDate} onChange={e => setNewSubject({ ...newSubject, examDate: e.target.value })} style={{ ...inputStyle, colorScheme: 'dark' }} />
              <input placeholder="Topics (comma separated)" value={newSubject.topics} onChange={e => setNewSubject({ ...newSubject, topics: e.target.value })} style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button className="btn-primary" onClick={handleAdd} style={{ flex: 1, borderRadius: 10 }}>Add Subject</button>
              <button className="btn-ghost" onClick={closeModal} style={{ flex: 1, borderRadius: 10 }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
