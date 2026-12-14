import React, { useEffect } from 'react';
import { Calendar, CheckCircle2, Clock, Coins, Star, X } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

export function SkillDetailModal({ skill, onClose, onGoToMarketplace }) {
  useEffect(() => {
    if (!skill) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [skill, onClose]);

  if (!skill) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
    >
      <div
        className="fixed inset-0 bg-zinc-950/50 backdrop-blur-[2px] dark:bg-black/75"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-white/[0.1] dark:bg-[#141419] dark:shadow-[0_24px_64px_rgba(0,0,0,0.75)]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="violet">{skill.category}</Badge>
            <Badge tone="neutral">{skill.level}</Badge>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill details"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-500 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200 cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <h3
          id="skill-modal-title"
          className="mt-4 font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-white"
        >
          {skill.title}
        </h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {skill.summary}
        </p>

        {/* Mentor & Metrics */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200/85 bg-zinc-50 p-3.5 dark:border-white/[0.07] dark:bg-[#1B1B22]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-xs font-bold text-white">
              {skill.mentorInitials}
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                {skill.mentorName}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {skill.mentorMajor}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {skill.rating} ({skill.reviewCount})
            </span>
            <span className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
              {skill.duration}
            </span>
          </div>
        </div>

        {/* Available Time Slots */}
        {Array.isArray(skill.availableSlots) &&
          skill.availableSlots.length > 0 && (
            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                Available Time Slots
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {skill.availableSlots.map((slot) => (
                  <span
                    key={slot}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200/80 bg-violet-50/70 px-2.5 py-1 text-xs font-medium tabular-nums text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/12 dark:text-violet-300"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          )}

        {/* Topics Covered */}
        {skill.topics && skill.topics.length > 0 && (
          <div className="mt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
              What you will cover
            </p>
            <ul className="mt-2.5 space-y-2">
              {skill.topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-white/[0.07]">
          <div className="inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-violet-700 dark:text-violet-300">
            <Coins className="h-4 w-4" />
            <span>
              Session Cost: {skill.credits}{' '}
              {skill.credits === 1 ? 'Credit' : 'Credits'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            {onGoToMarketplace && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  onClose();
                  onGoToMarketplace();
                }}
              >
                Open Marketplace
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
