'use client';

export const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-3xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 ${className}`}>{children}</div>
);

export const Button = ({ children, className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button {...props} className={`rounded-2xl px-4 py-2 text-sm font-medium transition active:scale-95 ${className}`}>{children}</button>
);

export const ProgressBar = ({ value }: { value: number }) => (
  <div className="h-2 w-full rounded-full bg-slate-100"><div className="h-2 rounded-full bg-slate-800 transition-all" style={{ width: `${Math.min(100, value)}%` }} /></div>
);
