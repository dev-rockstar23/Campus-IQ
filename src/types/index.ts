export interface Subject {
  id: string;
  name: string;
  examDate: string;
  topics: Topic[];
  color: string;
}

export interface Topic {
  id: string;
  name: string;
  done: boolean;
}

export interface Company {
  id: string;
  name: string;
  tier: 'dream' | 'mass' | 'super-dream';
  skills: SkillProgress[];
  applied: boolean;
}

export interface SkillProgress {
  skill: string;
  level: number; // 0-100
}

export interface Event {
  id: string;
  title: string;
  date: string;
  category: 'hackathon' | 'workshop' | 'fest' | 'seminar' | 'other';
  description: string;
  rsvp: boolean;
}

export interface Grade {
  subject: string;
  credits: number;
  grade: string; // A+, A, B+, B, C, D, F
}

export interface Semester {
  id: string;
  name: string;
  grades: Grade[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}
