# CampusIQ 🎓

> AI-Powered Campus Productivity Hub

## Chosen Vertical
Campus Environment

## Problem Statement
College students manage their academic and professional lives across scattered tools — separate apps for timetables, placement preparation, event discovery, and performance tracking. This fragmentation leads to missed deadlines, poor preparation, and lack of visibility into academic progress.

## Solution
CampusIQ is a unified, AI-powered campus productivity hub that brings together:
- Smart Study Planner with exam countdown and topic tracking
- Placement Prep Tracker with skill radar charts and practice quizzes
- Campus Event Board with RSVP and countdown timers
- Academic Analytics Dashboard with CGPA calculation and trend charts
- AI Study Assistant powered by Google Gemini (with offline FAQ fallback)

## Tech Stack
- **Frontend**: React 18 + Vite (TypeScript)
- **Styling**: Tailwind CSS v4 + custom CSS animations
- **Charts**: Recharts (BarChart, LineChart, RadarChart)
- **State**: localStorage (fully client-side, no backend)
- **AI**: Google Gemini API (gemini-1.5-flash) with local FAQ fallback
- **Deployment**: Vercel

## Working Methodology
1. Single-page application with sidebar navigation
2. All data persists in localStorage — works offline after first load
3. Sample data pre-populated for immediate demo
4. AI Assistant tries Gemini API first, falls back to 20+ FAQ pairs
5. All charts animate on mount; progress bars fill with CSS animation

## Assumptions
- Target users: Engineering/CS students in India
- No backend required — fully static and deployable on any CDN
- Gemini API key is optional (app works without it via FAQ fallback)
- Mobile responsive but optimized for desktop/tablet

## Running Locally
```bash
git clone <repo-url>
cd campusiq
npm install
cp .env.example .env   # optionally add your VITE_GEMINI_API_KEY
npm run dev
```
Open http://localhost:5173

## Deploying to Vercel
```bash
npm run build  # generates dist/
# Push to GitHub, then connect repo to Vercel
# Set VITE_GEMINI_API_KEY in Vercel environment variables (optional)
```

## Features
| Feature | Status |
|---------|--------|
| Study Planner | ✅ |
| Placement Prep + Quiz | ✅ |
| Event Board + RSVP | ✅ |
| Academic Analytics + CGPA | ✅ |
| AI Assistant | ✅ |
| Particle Animation | ✅ |
| Dark Theme + Glassmorphism | ✅ |
| localStorage Persistence | ✅ |
| Responsive Design | ✅ |
