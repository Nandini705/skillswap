import React from 'react';

const TONE_CLASSES = {
  indigo:
    'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-500/12 dark:text-violet-300 dark:border-violet-500/25',
  violet:
    'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-500/12 dark:text-violet-300 dark:border-violet-500/25',
  purple:
    'bg-purple-50 text-purple-700 border-purple-200/80 dark:bg-purple-500/12 dark:text-purple-300 dark:border-purple-500/25',
  neutral:
    'bg-zinc-100 text-zinc-700 border-zinc-200/90 dark:bg-white/[0.06] dark:text-zinc-300 dark:border-white/[0.09]',
  amber:
    'bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-500/12 dark:text-amber-300 dark:border-amber-500/25',
  emerald:
    'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-500/25',
};

export function Badge({ children, tone = 'violet', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE_CLASSES[tone] || TONE_CLASSES.violet} ${className}`}
    >
      {children}
    </span>
  );
}
