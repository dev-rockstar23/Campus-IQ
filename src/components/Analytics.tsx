import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Semester, Grade } from '../types';

function gradeToPoints(g: string): number {
  const map: Record<string, number> = { 'A+': 10, 'A': 9, 'B+': 8, 'B': 7, 'C': 6, 'D': 5, 'F': 0 };
  return map[g] ?? 0;
}

function calcSemGPA(grades: Grade[]): number {
  let p = 0, c = 0;
  grades.forEach(g => { p += gradeToPoints(g.grade) * g.credits; c += g.credits; });
  return c > 0 ? +(p / c).toFixed(2) : 0;
}

interface Props { semesters: Semester[]; setSemesters: (s: Semester[]) => void; }

export default function Analytics({ semesters, setSemesters }: Props) {
  const [selectedSem, setSelectedSem] = useState(semesters[semesters.length - 1]?.id ?? '');
  const [showAdd, setShowAdd] = useState(false);
  const [newGrade, setNewGrade] = useState({ subject: '', credits: '3', grade: 'A' });

  const cgpaData = semesters.map(s => ({ name: s.name, GPA: calcSemGPA(s.grades) }));
  const activeSem = semesters.find(s => s.id === selectedSem);
  const subjectData = activeSem?.grades.map(g => ({ name: g.subject, Grade: gradeToPoints(g.grade) })) ?? [];

  const totalCGPA = (() => {
    let p = 0, c = 0;
    semesters.forEach(s => s.grades.forEach(g => { p += gradeToPoints(g.grade) * g.credits; c += g.credits; }));
    return c > 0 ? (p / c).toFixed(2) : '0.00';
  })();

  const addGrade = () => {
    if (!newGrade.subject) { toast.error('Enter subject name'); return; }
    if (!activeSem) return;
    const updated = semesters.map(s =>
      s.id === selectedSem ? { ...s, grades: [...s.grades, { subject: newGrade.subject, credits: parseInt(newGrade.credits), grade: newGrade.grade }] } : s
    );
    setSemesters(updated);
    setNewGrade({ subject: '', credits: '3', grade: 'A' });
    setShowAdd(false);
    toast.success('Grade added! 📊');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">📊 Academic Analytics</h1>
        <div className="glass px-4 py-2 rounded-xl">
          <span className="text-slate-400 text-sm">Overall CGPA: </span>
          <span className="text-2xl font-bold" style={{ color: '#06b6d4' }}>{totalCGPA}</span>
        </div>
      </div>

      {/* CGPA Trend */}
      <div className="glass p-6 rounded-2xl">
        <h2 className="text-lg font-semibold text-white mb-4">📈 CGPA Trend</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={cgpaData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,179,237,0.1)" />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis domain={[0, 10]} tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(99,179,237,0.2)', borderRadius: '8px', color: '#e2e8f0' }} />
            <Line type="monotone" dataKey="GPA" stroke="#06b6d4" strokeWidth={3} dot={{ fill: '#06b6d4', r: 5 }} activeDot={{ r: 7 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Semester Selector + Subject Chart */}
      <div className="glass p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">📚 Subject Performance</h2>
          <div className="flex gap-2">
            {semesters.map(s => (
              <button key={s.id} onClick={() => setSelectedSem(s.id)}
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                style={{ background: selectedSem === s.id ? 'rgba(6,182,212,0.3)' : 'rgba(30,41,59,0.8)', color: selectedSem === s.id ? '#06b6d4' : '#94a3b8', border: `1px solid ${selectedSem === s.id ? '#06b6d4' : 'rgba(99,179,237,0.2)'}` }}>
                {s.name}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={subjectData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,179,237,0.1)" />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis domain={[0, 10]} tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(99,179,237,0.2)', borderRadius: '8px', color: '#e2e8f0' }} />
            <Bar dataKey="Grade" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        {/* Grade Table */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-slate-400">{activeSem?.name} — GPA: {activeSem ? calcSemGPA(activeSem.grades) : 0}</h3>
            <button onClick={() => setShowAdd(!showAdd)} className="text-sm px-3 py-1 rounded-lg" style={{ background: 'rgba(6,182,212,0.2)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.3)' }}>+ Add Grade</button>
          </div>
          {showAdd && (
            <div className="flex gap-2 mb-3">
              <input placeholder="Subject" value={newGrade.subject} onChange={e => setNewGrade({ ...newGrade, subject: e.target.value })} className="flex-1 px-3 py-2 rounded-lg text-white text-sm placeholder-slate-500 outline-none" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }} />
              <select value={newGrade.credits} onChange={e => setNewGrade({ ...newGrade, credits: e.target.value })} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }}>
                {[1, 2, 3, 4, 5].map(c => <option key={c} value={c}>{c}cr</option>)}
              </select>
              <select value={newGrade.grade} onChange={e => setNewGrade({ ...newGrade, grade: e.target.value })} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }}>
                {['A+', 'A', 'B+', 'B', 'C', 'D', 'F'].map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <button onClick={addGrade} className="px-3 py-2 rounded-lg text-white text-sm" style={{ background: 'rgba(6,182,212,0.3)' }}>Add</button>
            </div>
          )}
          <div className="space-y-1">
            {activeSem?.grades.map((g, i) => (
              <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg" style={{ background: 'rgba(30,41,59,0.4)' }}>
                <span className="text-sm text-slate-300">{g.subject}</span>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-slate-500">{g.credits} credits</span>
                  <span className="font-bold text-sm" style={{ color: gradeToPoints(g.grade) >= 9 ? '#10b981' : gradeToPoints(g.grade) >= 7 ? '#06b6d4' : '#f59e0b' }}>{g.grade}</span>
                  <span className="text-xs text-slate-500">{gradeToPoints(g.grade)}/10</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
