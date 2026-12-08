import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, TrendingUp, CheckSquare } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import { EmptyState } from './EmptyState';
import type { Subject, Event, Semester } from '../types';

function gradeToPoints(g: string): number {
  const map: Record<string, number> = { 'A+': 10, 'A': 9, 'B+': 8, 'B': 7, 'C': 6, 'D': 5, 'F': 0 };
  return map[g] ?? 0;
}

function calcCGPA(semesters: Semester[]): number {
  let totalPoints = 0, totalCredits = 0;
  semesters.forEach(s => s.grades.forEach(g => {
    totalPoints += gradeToPoints(g.grade) * g.credits;
    totalCredits += g.credits;
  }));
  return totalCredits > 0 ? +(totalPoints / totalCredits).toFixed(2) : 0;
}

interface Props {
  subjects: Subject[];
  events: Event[];
  semesters: Semester[];
  onNavigate: (id: string) => void;
}

export default function Dashboard({ subjects, events, semesters, onNavigate }: Props) {
  const cgpa = calcCGPA(semesters);
  const upcoming = subjects.filter(s => new Date(s.examDate) > new Date()).length;
  const rsvped = events.filter(e => e.rsvp).length;
  const thisWeekEvents = events.filter(e => {
    const diff = (new Date(e.date).getTime() - Date.now()) / (1000 * 3600 * 24);
    return diff >= 0 && diff <= 7;
  }).length;

  const stats = [
    { label: 'CGPA',               value: cgpa,            color: '#f97316', icon: <TrendingUp size={20} />,  section: 'analytics' },
    { label: 'Upcoming Exams',     value: upcoming,        color: '#06b6d4', icon: <BookOpen size={20} />,    section: 'study'     },
    { label: 'Events This Week',   value: thisWeekEvents,  color: '#8b5cf6', icon: <Calendar size={20} />,   section: 'events'    },
    { label: 'RSVPs',              value: rsvped,          color: '#10b981', icon: <CheckSquare size={20} />, section: 'events'    },
  ];

  const hasSubjects = subjects.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{ display: 'flex', flexDirection: 'column', gap: 32 }}
    >
      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {stats.map((s, i) => (
          <motion.button
            key={i}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05, ease: 'easeOut' }}
            onClick={() => onNavigate(s.section)}
            style={{
              padding: 24,
              textAlign: 'left',
              cursor: 'pointer',
              border: 'none',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <span className="stat-num" style={{ color: s.color, fontSize: 40 }}>
                <AnimatedCounter target={typeof s.value === 'number' ? s.value : 0} />
              </span>
              <span style={{ color: s.color, opacity: 0.7 }}>{s.icon}</span>
            </div>
            <div style={{ color: '#888', fontSize: 13 }}>{s.label}</div>
          </motion.button>
        ))}
      </div>

      {/* Study Progress */}
      <div className="card" style={{ padding: 28 }}>
        <h2 style={{ margin: '0 0 24px', fontSize: 18, fontWeight: 700, color: 'white' }}>
          Study Progress
        </h2>
        {!hasSubjects ? (
          <EmptyState
            icon={<BookOpen size={40} />}
            message="No subjects yet. Add your first subject in Study Planner."
            onAdd={() => onNavigate('study')}
            addLabel="Open Study Planner"
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {subjects.map((subj, i) => {
              const done = subj.topics.filter(t => t.done).length;
              const pct = subj.topics.length > 0 ? Math.round((done / subj.topics.length) * 100) : 0;
              return (
                <motion.div
                  key={subj.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8 }}>
                    <span style={{ color: '#ccc' }}>{subj.name}</span>
                    <span style={{ color: '#f97316' }}>{pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
        {[
          { label: '+ Add Subject',   section: 'study',     accent: '#f97316' },
          { label: '📋 Take Quiz',     section: 'placement', accent: '#06b6d4' },
          { label: '🤖 Ask AI',        section: 'ai',        accent: '#8b5cf6' },
        ].map((item, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
            onClick={() => onNavigate(item.section)}
            className="card"
            style={{
              padding: '18px 20px',
              fontSize: 14,
              fontWeight: 600,
              color: item.accent,
              cursor: 'pointer',
              border: 'none',
              textAlign: 'center',
            }}
          >
            {item.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
