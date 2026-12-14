import React from 'react';
import { Award, BookOpenCheck, GraduationCap, Sparkles } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { EmptyState } from '../components/common/EmptyState';

export function MentorDeskPage({ activeMember, onNavigate }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
              Mentor Desk
            </h1>
            <Badge tone="violet">Stage Ready</Badge>
          </div>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Prepare your skill offerings and manage peer mentoring sessions.
          </p>
        </div>
      </div>

      {/* Mentor Snapshot */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card padding="p-4.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
            Published Listings
          </p>
          <p className="mt-1.5 font-display text-2xl font-semibold tabular-nums text-zinc-950 dark:text-white">
            0
          </p>
        </Card>
        <Card padding="p-4.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
            Skills Taught
          </p>
          <p className="mt-1.5 font-display text-2xl font-semibold tabular-nums text-zinc-950 dark:text-white">
            {activeMember.skillsTaught}
          </p>
        </Card>
        <Card padding="p-4.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
            Suggested Skills to Share
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {activeMember.knownSkills.map((item) => (
              <Badge key={item} tone="purple">
                {item}
              </Badge>
            ))}
          </div>
        </Card>
      </div>

      {/* Placeholder + Layout Structure for Future Listing Builder */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <EmptyState
            icon={GraduationCap}
            badgeText="Mentor Tools Coming Next"
            title="Publish your first peer skill"
            description="In the next stage, you will be able to list skills you know, set credit rates, and manage student booking requests directly from Mentor Desk."
            actionLabel="Browse Existing Skills"
            onAction={() => onNavigate('marketplace')}
          />
        </div>

        <Card className="lg:col-span-2 bg-zinc-50/70 dark:bg-[#141419]">
          <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
            <Sparkles className="h-4 w-4" />
            <h2 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
              Mentor Checklist
            </h2>
          </div>
          <ul className="mt-4 space-y-3 text-xs text-zinc-600 dark:text-zinc-400">
            <li className="flex items-start gap-2.5">
              <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
              <span>Pick a focused 45–60 min topic you feel confident teaching.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-purple-600 dark:text-purple-400" />
              <span>Outline 3 practical takeaways learners will walk away with.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
              <span>Set a fair credit rate (typically 1–2 credits per session).</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
