import React from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  Coins,
  SearchX,
} from 'lucide-react';
import { PlatformHero } from '../components/dashboard/PlatformHero';
import { StatCard } from '../components/dashboard/StatCard';
import { QuickActions } from '../components/dashboard/QuickActions';
import { SkillCard } from '../components/dashboard/SkillCard';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

export function DashboardPage({
  activeMember,
  skills,
  searchQuery,
  onClearSearch,
  onNavigate,
  onSelectSkill,
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredSkills = normalizedQuery
    ? skills.filter(
        (skill) =>
          skill.title.toLowerCase().includes(normalizedQuery) ||
          skill.mentorName.toLowerCase().includes(normalizedQuery) ||
          skill.category.toLowerCase().includes(normalizedQuery)
      )
    : skills;

  const displayedSkills = normalizedQuery
    ? filteredSkills
    : filteredSkills.slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Platform Overview & Verified Student Roll Number Credential */}
      <PlatformHero />

      {/* Welcome Section */}
      <section
        aria-label="Student Welcome"
        className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-zinc-950 dark:text-white">
            Welcome back, {activeMember.name}!
          </h1>
          <p className="mt-1 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
            Ready to learn something new or share your skills today?
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">{activeMember.role}</Badge>
          {activeMember.knownSkills.slice(0, 2).map((skill) => (
            <Badge key={skill} tone="purple">
              Knows: {skill}
            </Badge>
          ))}
        </div>
      </section>

      {/* Statistics Cards */}
      <section aria-label="Member Statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Available Credits"
            value={activeMember.credits}
            helperText="Starter peer exchange balance"
            icon={Coins}
            accent="indigo"
          />
          <StatCard
            label="Active Sessions"
            value={activeMember.activeSessions}
            helperText="Scheduled upcoming swaps"
            icon={Calendar}
            accent="purple"
          />
          <StatCard
            label="Skills Taught"
            value={activeMember.skillsTaught}
            helperText="Sessions hosted as mentor"
            icon={Award}
            accent="violet"
          />
          <StatCard
            label="Skills Learned"
            value={activeMember.skillsLearned}
            helperText="Peer lessons completed"
            icon={BookOpen}
            accent="slate"
          />
        </div>
      </section>

      {/* Quick Actions */}
      <QuickActions onNavigate={onNavigate} />

      {/* Recommended Skills */}
      <section aria-labelledby="recommended-skills-heading" className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="recommended-skills-heading"
              className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-white"
            >
              Recommended Skills
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              {normalizedQuery
                ? `Showing ${filteredSkills.length} match${
                    filteredSkills.length === 1 ? '' : 'es'
                  } for "${searchQuery}"`
                : 'Curated student-led sessions matching your learning interests'}
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('marketplace')}
          >
            <span>Browse Marketplace</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        {displayedSkills.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {displayedSkills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                onViewDetails={onSelectSkill}
              />
            ))}
          </div>
        ) : (
          <Card className="flex flex-col items-center justify-center py-10 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400">
              <SearchX className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-zinc-950 dark:text-zinc-100">
              No skills match "{searchQuery}"
            </h3>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Try searching by another topic, mentor name, or category.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={onClearSearch}
            >
              Clear Search
            </Button>
          </Card>
        )}
      </section>
    </div>
  );
}
