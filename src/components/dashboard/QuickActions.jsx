import React from 'react';
import { ArrowRight, Calendar, Compass, GraduationCap } from 'lucide-react';

const ACTIONS = [
  {
    id: 'marketplace',
    title: 'Explore Skills',
    description: 'Browse peer-taught sessions across tech, design, and arts.',
    icon: Compass,
    accent:
      'border-violet-200/80 bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white group-hover:border-transparent dark:border-violet-500/25 dark:bg-violet-500/12 dark:text-violet-300 dark:group-hover:bg-violet-600 dark:group-hover:text-white',
  },
  {
    id: 'mentor',
    title: 'Teach a Skill',
    description: 'Share what you know with classmates and earn learning credits.',
    icon: GraduationCap,
    accent:
      'border-purple-200/80 bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white group-hover:border-transparent dark:border-purple-500/25 dark:bg-purple-500/12 dark:text-purple-300 dark:group-hover:bg-purple-600 dark:group-hover:text-white',
  },
  {
    id: 'sessions',
    title: 'View My Sessions',
    description: 'Check scheduled swaps, requests, and completed lessons.',
    icon: Calendar,
    accent:
      'border-zinc-200/90 bg-zinc-100 text-zinc-700 group-hover:bg-violet-600 group-hover:text-white group-hover:border-transparent dark:border-white/[0.09] dark:bg-white/[0.06] dark:text-zinc-300 dark:group-hover:bg-violet-600 dark:group-hover:text-white',
  },
];

export function QuickActions({ onNavigate }) {
  return (
    <section aria-labelledby="quick-actions-heading">
      <div className="mb-3 flex items-center justify-between">
        <h2
          id="quick-actions-heading"
          className="font-display text-sm font-semibold uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400"
        >
          Quick Actions
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onNavigate(action.id)}
              className="group flex items-start gap-4 rounded-2xl border border-zinc-200/90 bg-white p-4.5 text-left shadow-[0_1px_2px_rgba(9,9,11,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-[0_8px_24px_rgba(124,58,237,0.08)] dark:border-white/[0.08] dark:bg-[#121216] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset,0_6px_18px_rgba(0,0,0,0.35)] dark:hover:border-violet-500/40 cursor-pointer"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${action.accent}`}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-zinc-950 group-hover:text-violet-700 dark:text-zinc-100 dark:group-hover:text-violet-300 transition-colors">
                    {action.title}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-violet-600 dark:text-zinc-500 dark:group-hover:text-violet-400" />
                </div>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {action.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
