import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { quizBank } from '../data/quizBank';
import type { Company } from '../types';

interface Props { companies: Company[]; setCompanies: (c: Company[]) => void; }

export default function PlacementPrep({ companies, setCompanies }: Props) {
  const [quizTopic, setQuizTopic] = useState<string | null>(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [quizDone, setQuizDone] = useState(false);

  const topics = ['DSA', 'Aptitude', 'Core CS'];
  const tierColor: Record<string, string> = { 'mass': '#06b6d4', 'dream': '#3b82f6', 'super-dream': '#f59e0b' };
  const tierLabel: Record<string, string> = { 'mass': 'Mass Recruiter', 'dream': 'Dream Company', 'super-dream': '⭐ Super Dream' };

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
      <div className="flex items-center justify-center min-h-96">
        <div className="glass p-8 rounded-2xl text-center max-w-md">
          <div className="text-6xl mb-4">{score >= 7 ? '🏆' : score >= 5 ? '🎯' : '📚'}</div>
          <h2 className="text-2xl font-bold text-white mb-2">Quiz Complete!</h2>
          <p className="text-slate-400 mb-4">Topic: {quizTopic}</p>
          <div className="text-5xl font-bold mb-2" style={{ color: '#06b6d4' }}>{score}/{currentQuestions.length}</div>
          <p className="text-slate-400 mb-6">{score >= 7 ? 'Excellent! 🌟' : score >= 5 ? 'Good job! Keep practicing.' : 'Keep studying! You can do it.'}</p>
          <button onClick={() => { setQuizTopic(null); setQuizDone(false); }} className="px-6 py-3 rounded-xl font-semibold text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6)' }}>Back to Prep</button>
        </div>
      </div>
    );
  }

  if (quizTopic && currentQ) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">{quizTopic} Quiz</h2>
          <span className="text-slate-400">Q {quizIndex + 1}/{currentQuestions.length}</span>
        </div>
        <div className="w-full h-2 rounded-full" style={{ background: 'rgba(51,65,85,0.8)' }}>
          <div className="h-2 rounded-full transition-all" style={{ width: `${((quizIndex + 1) / currentQuestions.length) * 100}%`, background: 'linear-gradient(90deg,#06b6d4,#3b82f6)' }} />
        </div>
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-6">{currentQ.question}</h3>
          <div className="space-y-3">
            {currentQ.options.map((opt, i) => {
              let bg = 'rgba(30,41,59,0.8)';
              let border = 'rgba(99,179,237,0.2)';
              if (selected !== null) {
                if (i === currentQ.correct) { bg = 'rgba(16,185,129,0.2)'; border = '#10b981'; }
                else if (i === selected) { bg = 'rgba(239,68,68,0.2)'; border = '#ef4444'; }
              }
              return (
                <button key={i} onClick={() => handleAnswer(i)}
                  className="w-full text-left px-4 py-3 rounded-xl transition-all"
                  style={{ background: bg, border: `1px solid ${border}`, color: '#e2e8f0' }}>
                  <span className="font-mono text-cyan-400 mr-3">{String.fromCharCode(65 + i)}.</span>{opt}
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <div className="mt-4 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)' }}>
              <p className="text-sm text-cyan-300">💡 {currentQ.explanation}</p>
            </div>
          )}
          {selected !== null && (
            <button onClick={nextQuestion} className="mt-4 w-full py-3 rounded-xl font-semibold text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6)' }}>
              {quizIndex + 1 >= currentQuestions.length ? 'See Results' : 'Next Question →'}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">🎯 Placement Prep</h1>

      {/* Company Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {companies.map(company => {
          const radarData = company.skills.map(s => ({ subject: s.skill, A: s.level, fullMark: 100 }));
          return (
            <div key={company.id} className="glass p-5 rounded-2xl card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-white">{company.name}</h3>
                <span className="text-xs px-2 py-1 rounded-full" style={{ background: tierColor[company.tier] + '22', color: tierColor[company.tier] }}>{tierLabel[company.tier]}</span>
              </div>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="rgba(99,179,237,0.2)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                    <Radar name="Level" dataKey="A" stroke={tierColor[company.tier]} fill={tierColor[company.tier]} fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <button
                onClick={() => {
                  setCompanies(companies.map(c => c.id === company.id ? { ...c, applied: !c.applied } : c));
                  toast.success(company.applied ? 'Application removed' : 'Marked as applied! ✅');
                }}
                className="w-full mt-2 py-2 rounded-xl text-sm font-semibold transition-all"
                style={{ background: company.applied ? 'rgba(16,185,129,0.2)' : 'rgba(30,41,59,0.8)', color: company.applied ? '#10b981' : '#94a3b8', border: `1px solid ${company.applied ? '#10b981' : 'rgba(99,179,237,0.2)'}` }}>
                {company.applied ? '✅ Applied' : 'Mark Applied'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Quiz Section */}
      <div className="glass p-6 rounded-2xl">
        <h2 className="text-lg font-semibold text-white mb-4">🧠 Practice Quiz</h2>
        <div className="grid grid-cols-3 gap-4">
          {topics.map(topic => (
            <button key={topic} onClick={() => startQuiz(topic)}
              className="py-4 rounded-xl font-semibold text-white card-hover transition-all"
              style={{ background: 'linear-gradient(135deg,rgba(6,182,212,0.2),rgba(59,130,246,0.2))', border: '1px solid rgba(6,182,212,0.3)' }}>
              {topic === 'DSA' ? '⚡' : topic === 'Aptitude' ? '🧮' : '💻'} {topic}
              <div className="text-xs text-slate-400 mt-1">10 questions</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
