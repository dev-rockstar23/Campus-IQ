import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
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
    {
      id: '1', role: 'assistant',
      content: "👋 Hi! I'm your CampusIQ AI Assistant. Ask me about study tips, placement prep, interview advice, projects, or anything campus-related!",
      timestamp: Date.now(),
    },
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
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `You are CampusIQ, a helpful AI assistant for college students in India. Answer concisely and helpfully: ${text}` }] }],
          }),
        }
      );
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
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}
    >
      <h1 style={{ margin: '0 0 20px', fontSize: 28, fontWeight: 700, color: 'white' }}>AI Study Assistant</h1>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{
                maxWidth: '80%', padding: '12px 16px', fontSize: 14, lineHeight: 1.6,
                background: msg.role === 'user' ? '#f97316' : 'rgba(255,255,255,0.05)',
                color: 'white',
                border: msg.role === 'assistant' ? '1px solid rgba(255,255,255,0.08)' : 'none',
                borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
              }}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <div style={{ padding: '12px 16px', borderRadius: '20px 20px 20px 4px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 8, height: 8, borderRadius: '50%', background: '#f97316',
                      animation: `bounce 1s ${i * 0.2}s infinite`,
                    }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ padding: 16, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && void sendMessage()}
              placeholder="Ask about study tips, placement, coding..."
              style={{
                flex: 1, padding: '12px 16px', borderRadius: 100,
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                color: 'white', outline: 'none', fontSize: 14,
              }}
            />
            <button
              onClick={() => void sendMessage()}
              disabled={loading || !input.trim()}
              className="btn-primary"
              style={{ opacity: loading || !input.trim() ? 0.5 : 1, borderRadius: 100, padding: '12px 24px' }}
            >
              Send
            </button>
          </div>
          <p style={{ margin: '8px 0 0', fontSize: 11, color: '#444' }}>
            Powered by Gemini AI · Falls back to built-in FAQ if no API key
          </p>
        </div>
      </div>

      <style>{`@keyframes bounce { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }`}</style>
    </motion.div>
  );
}
