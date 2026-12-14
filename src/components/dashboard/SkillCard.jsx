import React from 'react';
import { Calendar, Clock, Coins, Star } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

export function SkillCard({ skill, onViewDetails }) {
  const slots = Array.isArray(skill.availableSlots) ? skill.availableSlots : [];

  return (
    <Card
      hoverable
      padding="p-5"
      className="flex h-full flex-col justify-between"
    >
      <div>
        {/* Category, Level & Credit Cost */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone="violet">{skill.category}</Badge>
            {skill.level && <Badge tone="neutral">{skill.level}</Badge>}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-purple-200/80 bg-purple-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-purple-700 dark:border-purple-500/25 dark:bg-purple-500/12 dark:text-purple-300">
            <Coins className="h-3.5 w-3.5" />
            {skill.credits} {skill.credits === 1 ? 'Credit' : 'Credits'}
          </span>
        </div>

        {/* Title & Summary */}
        <h3 className="mt-3.5 font-display text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 leading-snug">
          {skill.title}
        </h3>
        <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
          {skill.summary}
        </p>

        {/* Mentor Info */}
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-zinc-200/75 bg-zinc-50 px-3 py-2 dark:border-white/[0.06] dark:bg-[#17171D]">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
            {skill.mentorInitials}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
              {skill.mentorName}
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
              {skill.mentorMajor}
            </p>
          </div>
        </div>

        {/* Available Time Slots */}
        {slots.length > 0 && (
          <div className="mt-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              <Calendar className="h-3 w-3 text-violet-600 dark:text-violet-400" />
              <span>Available slots</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {slots.map((slot) => (
                <span
                  key={slot}
                  className="inline-flex items-center rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium tabular-nums text-zinc-700 dark:border-white/[0.07] dark:bg-[#17171D] dark:text-zinc-300"
                >
                  {slot}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer: Rating, Duration & View Details */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3.5 dark:border-white/[0.06]">
        <div className="flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {skill.rating}
            <span className="font-normal text-zinc-400 dark:text-zinc-500">
              ({skill.reviewCount})
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
            <Clock className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
            {skill.duration}
          </span>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => onViewDetails(skill)}
        >
          View Details
        </Button>
      </div>
    </Card>
  );
}
