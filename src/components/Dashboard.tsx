import React from 'react';
import AnimatedCounter from './AnimatedCounter';
import ParticleBackground from './ParticleBackground';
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
    const d = new Date(e.date);
    const now = new Date();
    const diff = (d.getTime() - now.getTime()) / (1000 * 3600 * 24);
    return diff >= 0 && diff <= 7;
  }).length;

  const stats = [
    { label: 'CGPA', value: cgpa, suffix: '', color: '#06b6d4', onClick: () => onNavigate('analytics') },
    { label: 'Upcoming Exams', value: upcoming, suffix: '', color: '#3b82f6', onClick: () => onNavigate('study') },
    { label: 'Events This Week', value: thisWeekEvents, suffix: '', color: '#8b5cf6', onClick: () => onNavigate('events') },
    { label: 'RSVPs', value: rsvped, suffix: '', color: '#f59e0b', onClick: () => onNavigate('events') },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg,#0f172a,#1e293b)', minHeight: '220px', border: '1px solid rgba(6,182,212,0.2)' }}>
        <ParticleBackground />
        <div className="relative z-10 p-8">
          <h1 className="text-4xl font-bold mb-2" style={{ background: 'linear-gradient(90deg,#06b6d4,#3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Welcome to CampusIQ 🎓
          </h1>
          <p className="text-slate-400 text-lg mb-6">Your AI-powered campus productivity hub</p>
          <div className="flex gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400"><AnimatedCounter target={2400} suffix="+" /></div>
              <div className="text-xs text-slate-500 mt-1">Students Helped</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400"><AnimatedCounter target={6} /></div>
              <div className="text-xs text-slate-500 mt-1">AI Features</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400"><AnimatedCounter target={94} suffix="%" /></div>
              <div className="text-xs text-slate-500 mt-1">Accuracy</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <button key={i} onClick={s.onClick} className="glass p-5 rounded-2xl card-hover text-left w-full fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="text-3xl font-bold mb-1" style={{ color: s.color }}>{s.value}{s.suffix}</div>
            <div className="text-sm text-slate-400">{s.label}</div>
          </button>
        ))}
      </div>

      {/* Subject Progress */}
      <div className="glass p-6 rounded-2xl">
        <h2 className="text-lg font-semibold text-white mb-4">📚 Study Progress</h2>
        <div className="space-y-4">
          {subjects.map(subj => {
            const done = subj.topics.filter(t => t.done).length;
            const pct = subj.topics.length > 0 ? Math.round((done / subj.topics.length) * 100) : 0;
            return (
              <div key={subj.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">{subj.name}</span>
                  <span style={{ color: subj.color }}>{pct}%</span>
                </div>
                <div className="h-2 rounded-full" style={{ background: 'rgba(51,65,85,0.8)' }}>
                  <div className="h-2 rounded-full progress-fill" style={{ '--progress': `${pct}%`, background: subj.color } as React.CSSProperties} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { label: '+ Add Study Session', section: 'study', color: '#06b6d4' },
          { label: '📋 Take Quiz', section: 'placement', color: '#3b82f6' },
          { label: '🤖 Ask AI', section: 'ai', color: '#8b5cf6' },
        ].map((item, i) => (
          <button key={i} onClick={() => onNavigate(item.section)}
            className="py-4 rounded-xl font-semibold text-white transition-all card-hover"
            style={{ background: `linear-gradient(135deg,${item.color}22,${item.color}44)`, border: `1px solid ${item.color}44` }}>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
