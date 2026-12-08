import type { Subject, Company, Event, Semester } from '../types';

export const defaultSubjects: Subject[] = [
  {
    id: '1', name: 'Data Structures & Algorithms', examDate: '2025-07-15', color: '#06b6d4',
    topics: [
      { id: '1a', name: 'Arrays & Strings', done: true },
      { id: '1b', name: 'Linked Lists', done: true },
      { id: '1c', name: 'Trees & Graphs', done: false },
      { id: '1d', name: 'Dynamic Programming', done: false },
    ]
  },
  {
    id: '2', name: 'Database Management Systems', examDate: '2025-07-18', color: '#3b82f6',
    topics: [
      { id: '2a', name: 'SQL Basics', done: true },
      { id: '2b', name: 'Normalization', done: true },
      { id: '2c', name: 'Transactions & ACID', done: true },
      { id: '2d', name: 'NoSQL Concepts', done: false },
    ]
  },
  {
    id: '3', name: 'Operating Systems', examDate: '2025-07-22', color: '#8b5cf6',
    topics: [
      { id: '3a', name: 'Process Management', done: true },
      { id: '3b', name: 'Memory Management', done: false },
      { id: '3c', name: 'File Systems', done: false },
      { id: '3d', name: 'Deadlocks', done: false },
    ]
  },
  {
    id: '4', name: 'Computer Networks', examDate: '2025-07-25', color: '#f59e0b',
    topics: [
      { id: '4a', name: 'OSI Model', done: true },
      { id: '4b', name: 'TCP/IP', done: false },
      { id: '4c', name: 'Routing Protocols', done: false },
      { id: '4d', name: 'Network Security', done: false },
    ]
  },
];

export const defaultCompanies: Company[] = [
  {
    id: '1', name: 'Google', tier: 'super-dream', applied: false,
    skills: [
      { skill: 'DSA', level: 65 },
      { skill: 'System Design', level: 30 },
      { skill: 'Problem Solving', level: 70 },
      { skill: 'Communication', level: 80 },
    ]
  },
  {
    id: '2', name: 'Infosys', tier: 'mass', applied: true,
    skills: [
      { skill: 'DSA', level: 80 },
      { skill: 'OOPs', level: 85 },
      { skill: 'SQL', level: 90 },
      { skill: 'Communication', level: 75 },
    ]
  },
  {
    id: '3', name: 'TCS', tier: 'mass', applied: true,
    skills: [
      { skill: 'Aptitude', level: 85 },
      { skill: 'Verbal', level: 80 },
      { skill: 'Coding', level: 75 },
      { skill: 'HR Round', level: 90 },
    ]
  },
];

export const defaultEvents: Event[] = [
  { id: '1', title: 'National Hackathon 2025', date: '2025-07-10', category: 'hackathon', description: 'Build innovative solutions in 24 hours. Cash prizes worth ₹1 Lakh!', rsvp: true },
  { id: '2', title: 'AI/ML Workshop', date: '2025-07-12', category: 'workshop', description: 'Hands-on workshop on Machine Learning with Python and scikit-learn.', rsvp: false },
  { id: '3', title: 'Technovanza 2025', date: '2025-07-20', category: 'fest', description: 'Annual tech festival with competitions, talks, and networking.', rsvp: true },
  { id: '4', title: 'Campus Placement Seminar', date: '2025-07-08', category: 'seminar', description: 'Tips and strategies from alumni placed at top companies.', rsvp: false },
  { id: '5', title: 'Web Dev Bootcamp', date: '2025-07-15', category: 'workshop', description: 'React + Node.js intensive 3-day bootcamp for final-year students.', rsvp: true },
];

export const defaultSemesters: Semester[] = [
  {
    id: 'sem5',
    name: 'Semester 5',
    grades: [
      { subject: 'DSA', credits: 4, grade: 'A' },
      { subject: 'DBMS', credits: 4, grade: 'A+' },
      { subject: 'OS', credits: 3, grade: 'B+' },
      { subject: 'CN', credits: 3, grade: 'A' },
      { subject: 'TOC', credits: 3, grade: 'B' },
    ]
  },
  {
    id: 'sem6',
    name: 'Semester 6',
    grades: [
      { subject: 'ML', credits: 4, grade: 'A+' },
      { subject: 'Web Dev', credits: 3, grade: 'A+' },
      { subject: 'Cloud Computing', credits: 3, grade: 'A' },
      { subject: 'Compiler Design', credits: 3, grade: 'B+' },
      { subject: 'Soft Skills', credits: 2, grade: 'A' },
    ]
  },
];
