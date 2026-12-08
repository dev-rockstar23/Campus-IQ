import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { BarChart2 } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { EmptyState } from './EmptyState';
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

const CHART_TOOLTIP = { backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', color: 'white' };
const AXIS_TICK = { fill: '#888888', fontSize: 12 };
const GRID = 'rgba(255,255,255,0.06)';

interface Props { semesters: Semester[]; setSemesters: (s: Semester[]) => void; }

export default function Analytics({ semesters, setSemesters }: Props) {
  const [selectedSem, setSelectedSem] = useState(semesters[semesters.length - 1]?.id ?? '');
  const [showAdd, setShowAdd] = useState(false);
  const [showAddSem, setShowAddSem] = useState(false);
  const [newGrade, setNewGrade] = useState({ subject: '', credits: '3', grade: 'A' });
  const [newSemName, setNewSemName] = useState('');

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
      s.id === selectedSem
        ? { ...s, grades: [...s.grades, { subject: newGrade.subject, credits: parseInt(newGrade.credits), grade: newGrade.grade }] }
        : s
    );
    setSemesters(updated);
    setNewGrade({ subject: '', credits: '3', grade: 'A' });
    setShowAdd(false);
    toast.success('Grade added! 📊');
  };

  const addSemester = () => {
    if (!newSemName.trim()) { toast.error('Enter semester name'); return; }
    const sem: Semester = { id: Date.now().toString(), name: newSemName.trim(), grades: [] };
    const updated = [...semesters, sem];
    setSemesters(updated);
    setSelectedSem(sem.id);
    setNewSemName('');
    setShowAddSem(false);
    toast.success('Semester added!');
  };

  const inputStyle: React.CSSProperties = {
    padding: '10px 14px', borderRadius: 8,
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
    color: 'white', outline: 'none', fontSize: 13,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 28 }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: 'white' }}>Academic Analytics</h1>
        <div className="card" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: '#888', fontSize: 13 }}>Overall CGPA</span>
          <span className="stat-num" style={{ color: '#f97316', fontSize: 32 }}>{totalCGPA}</span>
        </div>
      </div>

      {semesters.length === 0 ? (
        <>
          <EmptyState
            icon={<BarChart2 size={48} />}
            message="No semesters yet. Add a semester to start tracking your grades."
            onAdd={() => setShowAddSem(true)}
            addLabel="+ Add Semester"
          />
          {showAddSem && (
            <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.75)' }}>
              <div className="card" style={{ padding: 28, width: '100%', maxWidth: 400, margin: '0 16px' }}>
                <h2 style={{ margin: '0 0 16px', color: 'white', fontSize: 18, fontWeight: 700 }}>Add Semester</h2>
                <input placeholder="e.g. Semester 1" value={newSemName} onChange={e => setNewSemName(e.target.value)}
                  style={{ ...inputStyle, width: '100%', boxSizing: 'border-box', marginBottom: 16 }} />
                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn-primary" onClick={addSemester} style={{ flex: 1, borderRadius: 10 }}>Add</button>
                  <button className="btn-ghost" onClick={() => setShowAddSem(false)} style={{ flex: 1, borderRadius: 10 }}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {/* CGPA Trend */}
          <div className="card" style={{ padding: 28 }}>
            <h2 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700, color: 'white' }}>📈 CGPA Trend</h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={cgpaData}>
                <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
                <XAxis dataKey="name" tick={AXIS_TICK} />
                <YAxis domain={[0, 10]} tick={AXIS_TICK} />
                <Tooltip contentStyle={CHART_TOOLTIP} />
                <Line type="monotone" dataKey="GPA" stroke="#f97316" strokeWidth={3}
                  dot={{ fill: '#f97316', r: 5 }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Subject Performance */}
          <div className="card" style={{ padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'white' }}>📚 Subject Performance</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {semesters.map(s => (
                  <button key={s.id} onClick={() => setSelectedSem(s.id)} style={{
                    padding: '5px 14px', borderRadius: 8, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s',
                    background: selectedSem === s.id ? 'rgba(249,115,22,0.2)' : 'rgba(255,255,255,0.05)',
                    color: selectedSem === s.id ? '#f97316' : '#888',
                    border: `1px solid ${selectedSem === s.id ? '#f97316' : 'rgba(255,255,255,0.1)'}`,
                  }}>{s.name}</button>
                ))}
                <button onClick={() => setShowAddSem(true)} style={{
                  padding: '5px 14px', borderRadius: 8, fontSize: 13, cursor: 'pointer',
                  background: 'rgba(255,255,255,0.03)', color: '#888', border: '1px solid rgba(255,255,255,0.08)',
                }}>+ Sem</button>
              </div>
            </div>

            {subjectData.length === 0 ? (
              <EmptyState
                icon={<BarChart2 size={36} />}
                message="No grades yet for this semester."
                onAdd={() => setShowAdd(true)}
                addLabel="+ Add Grade"
              />
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={subjectData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
                  <XAxis dataKey="name" tick={AXIS_TICK} />
                  <YAxis domain={[0, 10]} tick={AXIS_TICK} />
                  <Tooltip contentStyle={CHART_TOOLTIP} />
                  <Bar dataKey="Grade" fill="#f97316" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}

            {/* Grade table */}
            <div style={{ marginTop: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ color: '#888', fontSize: 13 }}>
                  {activeSem?.name} — GPA: {activeSem ? calcSemGPA(activeSem.grades) : 0}
                </span>
                <button onClick={() => setShowAdd(!showAdd)} style={{
                  padding: '5px 12px', borderRadius: 8, fontSize: 12, cursor: 'pointer',
                  background: 'rgba(249,115,22,0.1)', color: '#f97316', border: '1px solid rgba(249,115,22,0.3)',
                }}>+ Add Grade</button>
              </div>
              {showAdd && (
                <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                  <input placeholder="Subject" value={newGrade.subject} onChange={e => setNewGrade({ ...newGrade, subject: e.target.value })}
                    style={{ ...inputStyle, flex: 1, minWidth: 120 }} />
                  <select value={newGrade.credits} onChange={e => setNewGrade({ ...newGrade, credits: e.target.value })} style={inputStyle}>
                    {[1, 2, 3, 4, 5].map(c => <option key={c} value={c}>{c}cr</option>)}
                  </select>
                  <select value={newGrade.grade} onChange={e => setNewGrade({ ...newGrade, grade: e.target.value })} style={inputStyle}>
                    {['A+', 'A', 'B+', 'B', 'C', 'D', 'F'].map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                  <button onClick={addGrade} style={{ ...inputStyle, background: 'rgba(249,115,22,0.2)', cursor: 'pointer', color: '#f97316', border: '1px solid #f9731644' }}>Add</button>
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {activeSem?.grades.map((g, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '10px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                  }}>
                    <span style={{ fontSize: 14, color: '#ccc' }}>{g.subject}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <span style={{ fontSize: 12, color: '#555' }}>{g.credits} cr</span>
                      <span style={{ fontWeight: 700, fontSize: 14, color: gradeToPoints(g.grade) >= 9 ? '#10b981' : gradeToPoints(g.grade) >= 7 ? '#f97316' : '#f59e0b' }}>
                        {g.grade}
                      </span>
                      <span style={{ fontSize: 12, color: '#555' }}>{gradeToPoints(g.grade)}/10</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Add Semester Modal */}
      {showAddSem && semesters.length > 0 && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.75)' }}>
          <div className="card" style={{ padding: 28, width: '100%', maxWidth: 400, margin: '0 16px' }}>
            <h2 style={{ margin: '0 0 16px', color: 'white', fontSize: 18, fontWeight: 700 }}>Add Semester</h2>
            <input placeholder="e.g. Semester 3" value={newSemName} onChange={e => setNewSemName(e.target.value)}
              style={{ ...inputStyle, width: '100%', boxSizing: 'border-box', marginBottom: 16 }} />
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-primary" onClick={addSemester} style={{ flex: 1, borderRadius: 10 }}>Add</button>
              <button className="btn-ghost" onClick={() => setShowAddSem(false)} style={{ flex: 1, borderRadius: 10 }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
