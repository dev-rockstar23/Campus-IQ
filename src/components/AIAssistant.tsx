import { useState, useRef, useEffect } from 'react';
import type { Message } from '../types';

const FAQ: Record<string, string> = {
  'study tips': 'Use the Pomodoro technique (25 min focus, 5 min break), review notes within 24 hours, teach concepts to a friend, and practice past papers.',
  'cgpa': 'To improve CGPA: attend all classes, submit assignments on time, form study groups, and focus on high-credit subjects.',
  'placement': 'Start DSA practice early, do 2-3 LeetCode problems daily, work on projects, and practice mock interviews.',
  'resume': 'Keep resume to 1 page, highlight projects with impact metrics, list relevant skills, include GitHub and LinkedIn links.',
  'interview': 'Research the company beforehand, practice STAR method for behavioral questions, ask thoughtful questions at the end.',
  'hackathon': 'Focus on a clear problem statement, MVP first then add features, use familiar tech stack, present the impact clearly.',
  'internship': 'Apply early (3-4 months before), customize each cover letter, build a strong portfolio on GitHub.',
  'time management': 'Use time-blocking, prioritize with Eisenhower matrix, limit social media to scheduled breaks.',
  'stress': 'Exercise regularly, maintain a sleep schedule, talk to friends/counselors, break large tasks into small steps.',
  'python': 'Python is great for ML/AI. Learn pandas, numpy, matplotlib first, then scikit-learn and TensorFlow.',
  'java': 'Java is widely used in placements. Focus on OOPs concepts, collections framework, and design patterns.',
  'dsa': 'Start with arrays, then move to linked lists, trees, graphs, and finally DP. LeetCode patterns are key.',
  'projects': 'Build 2-3 solid projects: a full-stack web app, an ML project, and something with real users if possible.',
  'communication': 'Join debate clubs, do mock GDs, write a blog, contribute to open source for async communication skills.',
  'backlog': 'Clear backlogs ASAP; they hurt placement shortlisting. Seek help from seniors or tutors.',
  'ml': 'Learn Python first, then linear algebra basics, then start with scikit-learn before deep learning frameworks.',
  'git': 'Learn: git clone, add, commit, push, pull, branch, merge, rebase. Contribute to open source on GitHub.',
  'competitive programming': 'Platforms: LeetCode, Codeforces, HackerRank. Start with easy problems, focus on patterns, not memorization.',
  'cloud': 'AWS Free Tier is great for learning. Start with EC2, S3, Lambda. Get AWS Cloud Practitioner certification.',
  'networking': 'Attend tech meetups, connect with alumni on LinkedIn, contribute to open source, attend college events.',
};

function getFAQAnswer(query: string): string {
  const q = query.toLowerCase();
  for (const [key, val] of Object.entries(FAQ)) {
    if (q.includes(key)) return val;
  }
  return `I don't have a specific answer for that, but here are some general tips: Stay consistent in your studies, practice coding daily, build projects, and don't hesitate to ask your professors or seniors for guidance. You've got this! 🎓`;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: '👋 Hi! I\'m your CampusIQ AI Assistant. Ask me about study tips, placement prep, interview advice, projects, or anything campus-related!', timestamp: Date.now() },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) throw new Error('No API key');
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `You are CampusIQ, a helpful AI assistant for college students in India. Answer concisely and helpfully: ${text}` }] }]
        })
      });
      if (!res.ok) throw new Error('API error');
      const data = await res.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text ?? 'Sorry, I could not get a response.';
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: reply, timestamp: Date.now() }]);
    } catch {
      const fallback = getFAQAnswer(text);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: fallback, timestamp: Date.now() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ height: 'calc(100vh - 120px)' }}>
      <h1 className="text-2xl font-bold text-white mb-4">🤖 AI Study Assistant</h1>
      <div className="glass rounded-2xl flex flex-col flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className="max-w-[80%] px-4 py-3 rounded-2xl text-sm"
                style={{
                  background: msg.role === 'user' ? 'linear-gradient(135deg,#06b6d4,#3b82f6)' : 'rgba(30,41,59,0.8)',
                  color: '#e2e8f0',
                  border: msg.role === 'assistant' ? '1px solid rgba(99,179,237,0.2)' : 'none',
                  borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                }}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="px-4 py-3 rounded-2xl" style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }}>
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => <div key={i} className="w-2 h-2 rounded-full" style={{ background: '#06b6d4', animation: `bounce 1s ${i * 0.2}s infinite` }} />)}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div className="p-4 border-t" style={{ borderColor: 'rgba(99,179,237,0.1)' }}>
          <div className="flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && void sendMessage()}
              placeholder="Ask about study tips, placement, coding..."
              className="flex-1 px-4 py-3 rounded-xl text-white placeholder-slate-500 outline-none"
              style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(99,179,237,0.2)' }}
            />
            <button onClick={() => void sendMessage()} disabled={loading || !input.trim()}
              className="px-4 py-3 rounded-xl font-semibold text-white transition-all"
              style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6)', opacity: loading || !input.trim() ? 0.5 : 1 }}>
              Send
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-2">Powered by Gemini AI · Falls back to built-in FAQ if no API key</p>
        </div>
      </div>
      <style>{`@keyframes bounce { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }`}</style>
    </div>
  );
}
