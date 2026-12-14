import React from 'react';
import { Card } from '../common/Card';

const ACCENT_MAP = {
  indigo:
    'border-violet-200/80 bg-violet-50 text-violet-600 dark:border-violet-500/25 dark:bg-violet-500/12 dark:text-violet-300',
  purple:
    'border-purple-200/80 bg-purple-50 text-purple-600 dark:border-purple-500/25 dark:bg-purple-500/12 dark:text-purple-300',
  violet:
    'border-violet-200/80 bg-violet-50 text-violet-600 dark:border-violet-500/25 dark:bg-violet-500/12 dark:text-violet-300',
  slate:
    'border-zinc-200/90 bg-zinc-100 text-zinc-700 dark:border-white/[0.09] dark:bg-white/[0.06] dark:text-zinc-300',
};

export function StatCard({
  label,
  value,
  helperText,
  icon: Icon,
  accent = 'indigo',
}) {
  return (
    <Card hoverable padding="p-5" className="flex flex-col justify-between">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
            {label}
          </p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-tight tabular-nums text-zinc-950 dark:text-white">
            {value}
          </p>
        </div>
        {Icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${ACCENT_MAP[accent] || ACCENT_MAP.indigo}`}
          >
            <Icon className="h-4.5 w-4.5" />
          </div>
        )}
      </div>
      {helperText && (
        <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
          {helperText}
        </p>
      )}
    </Card>
  );
}
