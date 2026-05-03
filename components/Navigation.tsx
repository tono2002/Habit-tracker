'use client';
import { AppSection } from '@/types';

const sections: AppSection[] = ['dashboard', 'habits', 'weight', 'todo', 'settings'];

export default function Navigation({ section, setSection }: { section: AppSection; setSection: (s: AppSection) => void }) {
  return (
    <>
      <aside className="hidden md:flex md:w-48 md:flex-col md:gap-2 md:p-4">
        {sections.map((s) => <button key={s} onClick={() => setSection(s)} className={`rounded-2xl px-3 py-2 text-left capitalize transition ${section === s ? 'bg-slate-900 text-white' : 'hover:bg-white'}`}>{s}</button>)}
      </aside>
      <nav className="fixed bottom-0 left-0 right-0 z-20 flex gap-1 border-t border-slate-200 bg-white p-2 md:hidden">
        {sections.map((s) => <button key={s} onClick={() => setSection(s)} className={`flex-1 rounded-xl py-2 text-xs capitalize ${section === s ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>{s}</button>)}
      </nav>
    </>
  );
}
