'use client';

import { useEffect, useMemo, useState } from 'react';
import { getLastNDays, toISODate } from '@/lib/date';
import { loadData, saveData } from '@/lib/storage';
import { HabitStatus, TodoTask } from '@/types';

export const useAppData = () => {
  const [data, setData] = useState(loadData());
  const [selectedDate, setSelectedDate] = useState(toISODate(new Date()));

  useEffect(() => saveData(data), [data]);

  const setHabitStatus = (habitId: string, status: HabitStatus) => {
    setData((prev) => {
      const filtered = prev.habitEntries.filter((e) => !(e.habitId === habitId && e.date === selectedDate));
      return { ...prev, habitEntries: [...filtered, { habitId, date: selectedDate, status }] };
    });
  };

  const addHabit = (name: string) => setData((p) => ({ ...p, habits: [...p.habits, { id: crypto.randomUUID(), name, createdAt: new Date().toISOString() }] }));
  const editHabit = (id: string, name: string) => setData((p) => ({ ...p, habits: p.habits.map((h) => (h.id === id ? { ...h, name } : h)) }));
  const deleteHabit = (id: string) => setData((p) => ({ ...p, habits: p.habits.filter((h) => h.id !== id), habitEntries: p.habitEntries.filter((e) => e.habitId !== id) }));

  const addWeight = (weight: number) => setData((p) => ({ ...p, weightEntries: [{ id: crypto.randomUUID(), date: selectedDate, weight }, ...p.weightEntries.filter((w) => w.date !== selectedDate)] }));

  const addTask = (title: string, categoryId: string) => setData((p) => ({ ...p, todoTasks: [{ id: crypto.randomUUID(), title, categoryId, completed: false, createdAt: new Date().toISOString() }, ...p.todoTasks] }));
  const editTask = (id: string, title: string, categoryId: string) => setData((p) => ({ ...p, todoTasks: p.todoTasks.map((t) => (t.id === id ? { ...t, title, categoryId } : t)) }));
  const toggleTask = (id: string) => setData((p) => ({ ...p, todoTasks: p.todoTasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)) }));
  const deleteTask = (id: string) => setData((p) => ({ ...p, todoTasks: p.todoTasks.filter((t) => t.id !== id) }));

  const metrics = useMemo(() => {
    const todayEntries = data.habitEntries.filter((e) => e.date === selectedDate);
    const done = todayEntries.filter((e) => e.status === 'completed').length;
    const total = data.habits.length || 1;
    const todayPct = Math.round((done / total) * 100);

    const calcRangeRate = (days: number) => {
      const dates = getLastNDays(days, selectedDate);
      const possible = data.habits.length * days || 1;
      const count = data.habitEntries.filter((e) => dates.includes(e.date) && e.status === 'completed').length;
      return Math.round((count / possible) * 100);
    };

    const completedByDay = new Map<string, number>();
    getLastNDays(120, selectedDate).forEach((d) => completedByDay.set(d, 0));
    data.habitEntries.forEach((e) => {
      if (e.status === 'completed' && completedByDay.has(e.date)) completedByDay.set(e.date, (completedByDay.get(e.date) || 0) + 1);
    });
    let current = 0, best = 0;
    const days = [...completedByDay.keys()];
    for (let i = days.length - 1; i >= 0; i--) {
      const full = (completedByDay.get(days[i]) || 0) === data.habits.length && data.habits.length > 0;
      if (i === days.length - 1 && full) current++;
      else if (current > 0 && full && i < days.length - 1 && (completedByDay.get(days[i + 1]) || 0) === data.habits.length) current++;
    }
    let temp = 0;
    for (const d of days) {
      const full = (completedByDay.get(d) || 0) === data.habits.length && data.habits.length > 0;
      temp = full ? temp + 1 : 0;
      best = Math.max(best, temp);
    }

    return { todayPct, weekly: calcRangeRate(7), monthly: calcRangeRate(30), currentStreak: current, bestStreak: best };
  }, [data, selectedDate]);

  return { data, selectedDate, setSelectedDate, setHabitStatus, addHabit, editHabit, deleteHabit, addWeight, addTask, editTask, toggleTask, deleteTask, metrics };
};
