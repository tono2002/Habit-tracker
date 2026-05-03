# Minimal Habit Tracker (Next.js + TypeScript)

A polished, minimalistic, Apple-inspired habit tracker that runs fully client-side with LocalStorage.

## Features
- Dashboard: today %, weekly/monthly rate, current/best streak, habit stats.
- Habits: add/edit/delete habits, mark ✅ / ❌ / empty, day navigation.
- Weight: daily entry, latest value, change from previous entry, history.
- To-do: add/edit/delete/toggle tasks, categories, filtering, pending/completed sections.
- Responsive UI: mobile-first, bottom nav on iPhone, sidebar on desktop.

## Stack
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- LocalStorage persistence (no backend)

## Quick start
```bash
npm install
npm run dev
```
Open: `http://localhost:3000`

## Project structure
- `app/` – app router entry, page, global styles
- `components/` – reusable UI and navigation
- `hooks/` – app state and actions
- `lib/` – date helpers + storage
- `types/` – TypeScript interfaces

## Data model
Interfaces included:
- `Habit`
- `HabitEntry`
- `WeightEntry`
- `TodoTask`
- `TodoCategory`

## Future improvements
- Authentication (Supabase/Auth.js/Firebase)
- Cloud sync and multi-device support
- Push/local notifications and reminders
- PWA installability + offline enhancements
- Better charts and habit analytics
