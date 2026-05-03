export interface Habit {
  id: string;
  name: string;
  createdAt: string;
}

export type HabitStatus = 'completed' | 'missed' | 'empty';

export interface HabitEntry {
  date: string;
  habitId: string;
  status: HabitStatus;
}

export interface WeightEntry {
  id: string;
  date: string;
  weight: number;
}

export interface TodoCategory {
  id: string;
  name: string;
}

export interface TodoTask {
  id: string;
  title: string;
  categoryId: string;
  completed: boolean;
  createdAt: string;
}

export type AppSection = 'dashboard' | 'habits' | 'weight' | 'todo' | 'settings';
