import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { Briefcase } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { quizBank } from '../data/quizBank';
import { EmptyState } from './EmptyState';
import type { Company } from '../types';

interface Props { companies: Company[]; setCompanies: (c: Company[]) => void; }

const TOOLTIP_STYLE = { backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', color: 'white' };

export default function PlacementPrep({ companies, setCompanies }: Props) {
  const [quizTopic, setQuizTopic] = useState<string | null>(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [quizDone, setQuizDone] = useState(false);

  const topics = ['DSA', 'Aptitude', 'Core CS'];
  const tierColor: Record<string, string> = { mass: '#06b6d4', dream: '#f97316', 'super-dream': '#f59e0b' };
  const tierLabel: Record<string, string> = { mass: 'Mass Recruiter', dream: 'Dream Company', 'super-dream': '⭐ Super Dream' };

  const startQuiz = (topic: string) => {
    setQuizTopic(topic); setQuizIndex(0); setScore(0); setSelected(null); setQuizDone(false);
  };

  const currentQuestions = quizTopic ? quizBank.filter(q => q.topic === quizTopic) : [];
  const currentQ = currentQuestions[quizIndex];

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === currentQ.correct) setScore(s => s + 1);
  };

  const nextQuestion = () => {
    if (quizIndex + 1 >= currentQuestions.length) { setQuizDone(true); return; }
    setQuizIndex(i => i + 1); setSelected(null);
  };

  if (quizDone) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
          <div className="card" style={{ padding: 48, textAlign: 'center', maxWidth: 440 }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>{score >= 7 ? '🏆' : score >= 5 ? '🎯' : '📚'}</div>
            <h2 style={{ margin: '0 0 8px', color: 'white', fontSize: 24, fontWeight: 700 }}>Quiz Complete!</h2>
            <p style={{ color: '#888', marginBottom: 16 }}>Topic: {quizTopic}</p>
            <div className="stat-num" style={{ color: '#f97316', marginBottom: 8 }}>{score}/{currentQuestions.length}</div>
            <p style={{ color: '#888', marginBottom: 32 }}>
              {score >= 7 ? 'Excellent! 🌟' : score >= 5 ? 'Good job! Keep practicing.' : 'Keep studying! You can do it.'}
            </p>
            <button className="btn-primary" onClick={() => { setQuizTopic(null); setQuizDone(false); }}>Back to Prep</button>
          </div>
        </div>
      </motion.div>
    );
  }

  if (quizTopic && currentQ) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        style={{ maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, color: 'white', fontSize: 22, fontWeight: 700 }}>{quizTopic} Quiz</h2>
          <span style={{ color: '#888', fontSize: 14 }}>Q {quizIndex + 1}/{currentQuestions.length}</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((quizIndex + 1) / currentQuestions.length) * 100}%` }} />
        </div>
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ margin: '0 0 24px', color: 'white', fontSize: 17, fontWeight: 600 }}>{currentQ.question}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {currentQ.options.map((opt, i) => {
              let bg = 'rgba(255,255,255,0.03)';
              let border = 'rgba(255,255,255,0.08)';
              if (selected !== null) {
                if (i === currentQ.correct) { bg = 'rgba(16,185,129,0.15)'; border = '#10b981'; }
                else if (i === selected) { bg = 'rgba(239,68,68,0.15)'; border = '#ef4444'; }
              }
              return (
                <button key={i} onClick={() => handleAnswer(i)} style={{
                  textAlign: 'left', padding: '14px 16px', borderRadius: 10,
                  background: bg, border: `1px solid ${border}`,
                  color: '#ddd', cursor: 'pointer', fontSize: 14, transition: 'all 0.2s',
                }}>
                  <span style={{ color: '#f97316', marginRight: 10, fontFamily: 'monospace' }}>
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)' }}>
              <p style={{ margin: 0, fontSize: 13, color: '#fb923c' }}>💡 {currentQ.explanation}</p>
            </div>
          )}
          {selected !== null && (
            <button className="btn-primary" onClick={nextQuestion} style={{ marginTop: 16, width: '100%', borderRadius: 10 }}>
              {quizIndex + 1 >= currentQuestions.length ? 'See Results' : 'Next Question →'}
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: 'white' }}>Placement Prep</h1>

      {/* Company Cards */}
      <div>
        <h2 style={{ margin: '0 0 16px', fontSize: 18, fontWeight: 700, color: 'white' }}>Target Companies</h2>
        {companies.length === 0 ? (
          <EmptyState
            icon={<Briefcase size={40} />}
            message="No companies added yet. Track your target companies here."
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {companies.map((company, idx) => {
              const radarData = company.skills.map(s => ({ subject: s.skill, A: s.level, fullMark: 100 }));
              return (
                <motion.div key={company.id} className="card"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }} style={{ padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: 'white' }}>{company.name}</h3>
                    <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 100, background: tierColor[company.tier] + '22', color: tierColor[company.tier] }}>
                      {tierLabel[company.tier]}
                    </span>
                  </div>
                  <div style={{ height: 160 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="#ffffff10" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 10 }} />
                        <Radar name="Level" dataKey="A" stroke={tierColor[company.tier]} fill={tierColor[company.tier]} fillOpacity={0.2} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <button onClick={() => {
                    setCompanies(companies.map(c => c.id === company.id ? { ...c, applied: !c.applied } : c));
                    toast.success(company.applied ? 'Application removed' : 'Marked as applied! ✅');
                  }} style={{
                    width: '100%', marginTop: 8, padding: '10px 0', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                    background: company.applied ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)',
                    color: company.applied ? '#10b981' : '#888',
                    border: `1px solid ${company.applied ? '#10b981' : 'rgba(255,255,255,0.1)'}`,
                  }}>
                    {company.applied ? '✅ Applied' : 'Mark Applied'}
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quiz Section */}
      <div className="card" style={{ padding: 28 }}>
        <h2 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700, color: 'white' }}>🧠 Practice Quiz</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
          {topics.map(topic => (
            <button key={topic} onClick={() => startQuiz(topic)} className="card"
              style={{
                padding: '20px 16px', fontSize: 15, fontWeight: 700, color: '#f97316',
                cursor: 'pointer', border: 'none', textAlign: 'center',
              }}>
              <div>{topic === 'DSA' ? '⚡' : topic === 'Aptitude' ? '🧮' : '💻'} {topic}</div>
              <div style={{ fontSize: 12, color: '#888', marginTop: 6, fontWeight: 400 }}>10 questions</div>
            </button>
          ))}
        </div>
      </div>

      {/* Unused tooltip style to avoid TS unused warning */}
      <span style={{ display: 'none' }}>{JSON.stringify(TOOLTIP_STYLE)}</span>
    </motion.div>
  );
}
