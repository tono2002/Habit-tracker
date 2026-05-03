'use client';

import { useMemo, useState } from 'react';
import Navigation from '@/components/Navigation';
import { Button, Card, ProgressBar } from '@/components/ui';
import { formatDate, shiftDate } from '@/lib/date';
import { useAppData } from '@/hooks/useAppData';
import { AppSection } from '@/types';

export default function Page() {
  const app = useAppData();
  const [section, setSection] = useState<AppSection>('dashboard');
  const [habitName, setHabitName] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCat, setTaskCat] = useState('c1');
  const [filterCat, setFilterCat] = useState('all');
  const [weight, setWeight] = useState('');

  const entriesMap = new Map(app.data.habitEntries.filter((e) => e.date === app.selectedDate).map((e) => [e.habitId, e.status]));
  const latestWeight = app.data.weightEntries.sort((a, b) => b.date.localeCompare(a.date))[0];
  const previousWeight = app.data.weightEntries.sort((a, b) => b.date.localeCompare(a.date))[1];
  const filteredTasks = app.data.todoTasks.filter((t) => filterCat === 'all' || t.categoryId === filterCat);
  const pending = filteredTasks.filter((t) => !t.completed);
  const done = filteredTasks.filter((t) => t.completed);

  const habitStats = useMemo(() => app.data.habits.map((h) => {
    const related = app.data.habitEntries.filter((e) => e.habitId === h.id);
    const completed = related.filter((e) => e.status === 'completed').length;
    return { name: h.name, rate: related.length ? Math.round((completed / related.length) * 100) : 0 };
  }), [app.data]);

  return <main className="mx-auto flex min-h-screen max-w-6xl pb-20 md:pb-4"><Navigation section={section} setSection={setSection} /><div className="flex-1 space-y-4 p-4 md:p-8">
    <header className="mb-2"><h1 className="text-3xl font-semibold tracking-tight">Habit Tracker</h1><p className="text-slate-500">Minimal daily focus</p></header>

    {section === 'dashboard' && <div className="grid gap-4 md:grid-cols-2">{[['Today', app.metrics.todayPct], ['Weekly', app.metrics.weekly], ['Monthly', app.metrics.monthly]].map(([label, val]) => <Card key={label as string}><p className="text-sm text-slate-500">{label as string}</p><p className="my-2 text-3xl font-semibold">{val}%</p><ProgressBar value={Number(val)} /></Card>)}
      <Card><p className="text-sm text-slate-500">Current streak</p><p className="text-3xl font-semibold">{app.metrics.currentStreak} days</p><p className="mt-2 text-sm text-slate-500">Best: {app.metrics.bestStreak} days</p></Card>
      <Card className="md:col-span-2"><p className="mb-3 text-sm text-slate-500">Habit stats</p><div className="space-y-3">{habitStats.map((h) => <div key={h.name}><div className="mb-1 flex justify-between text-sm"><span>{h.name}</span><span>{h.rate}%</span></div><ProgressBar value={h.rate} /></div>)}</div></Card>
    </div>}

    {section === 'habits' && <Card><div className="mb-4 flex items-center justify-between"><div><p className="text-lg font-semibold">Daily habits</p><p className="text-sm text-slate-500">{formatDate(app.selectedDate)}</p></div><div className="flex gap-2"><Button className="bg-slate-100" onClick={() => app.setSelectedDate(shiftDate(app.selectedDate, -1))}>←</Button><Button className="bg-slate-100" onClick={() => app.setSelectedDate(shiftDate(app.selectedDate, 1))}>→</Button></div></div>
      <div className="mb-4 flex gap-2"><input value={habitName} onChange={(e) => setHabitName(e.target.value)} placeholder="Add new habit" className="flex-1 rounded-2xl border border-slate-200 px-3 py-2" /><Button className="bg-slate-900 text-white" onClick={() => { if (habitName.trim()) app.addHabit(habitName.trim()); setHabitName(''); }}>Add</Button></div>
      <div className="space-y-3">{app.data.habits.map((h) => <div key={h.id} className="rounded-2xl border border-slate-200 p-3"><div className="mb-2 flex items-center justify-between"><input defaultValue={h.name} onBlur={(e) => app.editHabit(h.id, e.target.value)} className="bg-transparent font-medium" /><button onClick={() => app.deleteHabit(h.id)} className="text-sm text-rose-500">Delete</button></div><div className="flex gap-2">{[['completed', '✅'], ['missed', '❌'], ['empty', '—']].map(([s, icon]) => <Button key={s} className={`${entriesMap.get(h.id) === s ? 'bg-slate-900 text-white' : 'bg-slate-100'}`} onClick={() => app.setHabitStatus(h.id, s as any)}>{icon}</Button>)}</div></div>)}</div>
    </Card>}

    {section === 'weight' && <Card><p className="mb-3 text-lg font-semibold">Weight tracker</p><div className="mb-4 flex gap-2"><input value={weight} onChange={(e) => setWeight(e.target.value)} type="number" step="0.1" placeholder="Today's weight" className="flex-1 rounded-2xl border border-slate-200 px-3 py-2" /><Button className="bg-slate-900 text-white" onClick={() => { const w = Number(weight); if (w > 0) app.addWeight(w); setWeight(''); }}>Save</Button></div>
      <div className="mb-4 grid gap-3 md:grid-cols-2"><div className="rounded-2xl bg-slate-100 p-3"><p className="text-sm text-slate-500">Latest</p><p className="text-2xl font-semibold">{latestWeight?.weight ?? '-'} kg</p></div><div className="rounded-2xl bg-slate-100 p-3"><p className="text-sm text-slate-500">Change</p><p className="text-2xl font-semibold">{latestWeight && previousWeight ? `${(latestWeight.weight - previousWeight.weight).toFixed(1)} kg` : '-'}</p></div></div>
      <div className="space-y-2">{app.data.weightEntries.sort((a,b)=>b.date.localeCompare(a.date)).map((w) => <div key={w.id} className="flex justify-between rounded-xl border border-slate-200 px-3 py-2"><span>{formatDate(w.date)}</span><span>{w.weight} kg</span></div>)}</div>
    </Card>}

    {section === 'todo' && <Card><p className="mb-3 text-lg font-semibold">To-do list</p><div className="mb-3 flex gap-2"><input className="flex-1 rounded-2xl border border-slate-200 px-3 py-2" placeholder="Add task" value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} /><select className="rounded-2xl border border-slate-200 px-3 py-2" value={taskCat} onChange={(e) => setTaskCat(e.target.value)}>{app.data.todoCategories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select><Button className="bg-slate-900 text-white" onClick={() => { if(taskTitle.trim()) app.addTask(taskTitle.trim(), taskCat); setTaskTitle(''); }}>Add</Button></div>
      <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} className="mb-4 rounded-2xl border border-slate-200 px-3 py-2"><option value="all">All categories</option>{app.data.todoCategories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
      <p className="mb-2 text-sm font-medium text-slate-500">Pending</p><div className="space-y-2">{pending.map((t) => <TaskRow key={t.id} task={t} app={app} />)}</div>
      <p className="mb-2 mt-4 text-sm font-medium text-slate-500">Completed</p><div className="space-y-2">{done.map((t) => <TaskRow key={t.id} task={t} app={app} />)}</div>
    </Card>}

    {section === 'settings' && <Card><p className="text-lg font-semibold">Settings</p><p className="mt-2 text-sm text-slate-500">Local-first MVP. Ready for future Supabase/Firebase sync and auth integration.</p></Card>}
  </div></main>;
}

function TaskRow({ task, app }: { task: any; app: any }) {
  return <div className="flex items-center gap-2 rounded-xl border border-slate-200 p-2"><input type="checkbox" checked={task.completed} onChange={() => app.toggleTask(task.id)} /><input defaultValue={task.title} onBlur={(e) => app.editTask(task.id, e.target.value, task.categoryId)} className="flex-1 bg-transparent"/><button onClick={() => app.deleteTask(task.id)} className="text-sm text-rose-500">Delete</button></div>;
}
