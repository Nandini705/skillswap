import React, { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { EmptyState } from '../components/common/EmptyState';

const SESSION_TABS = [
  { id: 'upcoming', label: 'Upcoming (0)' },
  { id: 'requests', label: 'Pending Requests (0)' },
  { id: 'completed', label: 'Completed (0)' },
];

export function MySessionsPage({ activeMember, onNavigate }) {
  const [activeTab, setActiveTab] = useState('upcoming');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
              My Sessions
            </h1>
            <Badge tone="violet">Stage Ready</Badge>
          </div>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Manage upcoming learning exchanges and teaching sessions for{' '}
            <span className="font-medium text-zinc-900 dark:text-zinc-200">
              {activeMember.name}
            </span>
            .
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-medium tabular-nums text-zinc-600 dark:border-white/[0.08] dark:bg-[#121216] dark:text-zinc-300">
          <Clock className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          <span>Active Sessions: {activeMember.activeSessions}</span>
        </div>
      </div>

      {/* Session View Tabs */}
      <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-zinc-200/90 bg-white p-1.5 dark:border-white/[0.08] dark:bg-[#121216]">
        {SESSION_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                isActive
                  ? 'bg-violet-600 text-white shadow-2xs'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <EmptyState
        icon={Calendar}
        badgeText="0 Active Sessions"
        title={`No ${activeTab} sessions scheduled`}
        description="Once session booking is enabled in the next development stage, your scheduled peer lessons, time slots, and meeting links will appear here."
        actionLabel="Explore Skills"
        onAction={() => onNavigate('marketplace')}
      />
    </div>
  );
}
