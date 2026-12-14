import React from 'react';
import { IdCard, ShieldCheck, Sparkles } from 'lucide-react';
import { PLATFORM_INFO, STUDENT_ROLL_NUMBER } from '../../data/mockData';

export function PlatformHero() {
  return (
    <section
      aria-label="SkillSwap Overview"
      className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_8px_24px_rgba(9,9,11,0.03)] transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#121216] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset,0_16px_36px_rgba(0,0,0,0.4)]"
    >
      {/* Subtle 1px top violet hairline accent */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-violet-600/80 dark:bg-violet-500/80" />

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Branding, Tagline, Short Explanation */}
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/12 dark:text-violet-300">
            <Sparkles className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            <span>
              {PLATFORM_INFO.name} &middot; {PLATFORM_INFO.subtitle}
            </span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
            {PLATFORM_INFO.tagline}
          </h2>

          <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {PLATFORM_INFO.description}
          </p>
        </div>

        {/* Right: Clean Fintech-style Student Credential Card */}
        <div className="shrink-0 rounded-xl border border-zinc-200/90 bg-zinc-50/90 p-4 sm:p-4.5 lg:min-w-[272px] dark:border-white/[0.08] dark:bg-[#17171D]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
              <IdCard className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
              <span>Student ID</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
              <ShieldCheck className="h-3 w-3" />
              Verified
            </span>
          </div>

          <div className="mt-3">
            <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              College Roll Number
            </p>
            <div className="mt-1.5 flex items-center justify-between rounded-lg border border-zinc-200/90 bg-white px-3 py-2 shadow-2xs dark:border-white/[0.08] dark:bg-[#101014]">
              <span className="font-mono text-base font-semibold tracking-wider tabular-nums text-zinc-950 dark:text-white">
                {STUDENT_ROLL_NUMBER}
              </span>
              <span className="h-2 w-2 rounded-full bg-violet-500" />
            </div>
          </div>

          <p className="mt-2.5 text-[11px] text-zinc-500 dark:text-zinc-400">
            Campus Peer Exchange &middot; Active Cohort
          </p>
        </div>
      </div>
    </section>
  );
}
