'use client';

import { Habit, HabitEntry, TodoCategory, TodoTask, WeightEntry } from '@/types';

interface AppData {
  habits: Habit[];
  habitEntries: HabitEntry[];
  weightEntries: WeightEntry[];
  todoCategories: TodoCategory[];
  todoTasks: TodoTask[];
}

const KEY = 'habit-tracker-v1';

const initialData: AppData = {
  habits: [
    { id: 'h1', name: '10,000 steps', createdAt: new Date().toISOString() },
    { id: 'h2', name: 'No alcohol', createdAt: new Date().toISOString() },
    { id: 'h3', name: 'No beer', createdAt: new Date().toISOString() },
    { id: 'h4', name: 'Gym', createdAt: new Date().toISOString() },
    { id: 'h5', name: 'Sleep before midnight', createdAt: new Date().toISOString() }
  ],
  habitEntries: [],
  weightEntries: [],
  todoCategories: [
    { id: 'c1', name: 'University' },
    { id: 'c2', name: 'Work' },
    { id: 'c3', name: 'Personal' },
    { id: 'c4', name: 'Health' },
    { id: 'c5', name: 'Shopping' }
  ],
  todoTasks: []
};

export const loadData = (): AppData => {
  if (typeof window === 'undefined') return initialData;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...initialData, ...JSON.parse(raw) } : initialData;
  } catch {
    return initialData;
  }
};

export const saveData = (data: AppData) => {
  localStorage.setItem(KEY, JSON.stringify(data));
};
