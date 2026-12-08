import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, PlusCircle, BarChart2, Calendar, Brain, Award } from 'lucide-react';

const sections = [
  {
    num: '01',
    title: 'Getting Started',
    desc: 'Open any section from the sidebar to begin. All data starts empty — you own everything you add.',
    icon: <PlusCircle size={28} />,
  },
  {
    num: '02',
    title: 'Study Planner',
    desc: 'Add subjects with exam dates and topic checklists. Track your progress visually with animated progress bars.',
    icon: <BookOpen size={28} />,
  },
  {
    num: '03',
    title: 'Placement Prep',
    desc: 'Log target companies and skill levels, then take timed quizzes on DSA, Aptitude, and Core CS.',
    icon: <Brain size={28} />,
  },
  {
    num: '04',
    title: 'Events',
    desc: 'Add hackathons, workshops, seminars, and fests. RSVP to events and watch live countdowns.',
    icon: <Calendar size={28} />,
  },
  {
    num: '05',
    title: 'Analytics',
    desc: 'Enter semester grades to auto-calculate CGPA. Charts update instantly as you add more data.',
    icon: <BarChart2 size={28} />,
  },
  {
    num: '06',
    title: 'AI Assistant',
    desc: 'Ask anything campus-related — study strategies, resume tips, interview prep, and more.',
    icon: <Award size={28} />,
  },
];

export default function Guide() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{ padding: '8px 0' }}
    >
      <h1 className="heading-lg" style={{ marginBottom: 8, color: 'white' }}>
        How to Use CampusIQ
      </h1>
      <p style={{ color: '#888', marginBottom: 40, fontSize: 15 }}>
        Six features, zero friction — here's what each section does.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 20,
        }}
      >
        {sections.map((s, i) => (
          <motion.div
            key={s.num}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.07, ease: 'easeOut' }}
            style={{ padding: 24 }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: '#f97316',
                  color: 'white',
                  fontSize: 12,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {s.num}
              </span>
              <span style={{ color: '#f97316', marginTop: 2 }}>{s.icon}</span>
            </div>
            <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700, color: 'white' }}>
              {s.title}
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: '#888', lineHeight: 1.6 }}>
              {s.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
