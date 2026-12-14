import React, { useState } from 'react';
import { Compass, Layers, SearchX } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/mockData';
import { SkillCard } from '../components/dashboard/SkillCard';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

export function MarketplacePage({
  skills,
  searchQuery,
  onClearSearch,
  onSelectSkill,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredSkills = skills.filter((skill) => {
    const matchesCategory =
      selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      skill.title.toLowerCase().includes(normalizedQuery) ||
      skill.mentorName.toLowerCase().includes(normalizedQuery) ||
      skill.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
              Skill Marketplace
            </h1>
            <Badge tone="purple">{filteredSkills.length} Offers</Badge>
          </div>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Explore student-offered skills available for credit-based peer sessions.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-violet-200/80 bg-violet-50/80 px-3.5 py-2 text-xs font-medium text-violet-800 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300">
          <Compass className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          <span>Booking flow connects in upcoming stage</span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <Card padding="p-3.5" className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <Layers className="h-3.5 w-3.5" />
          Categories:
        </span>
        {SKILL_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                active
                  ? 'bg-violet-600 text-white shadow-2xs dark:bg-violet-600'
                  : 'border border-zinc-200/80 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#17171D] dark:text-zinc-400 dark:hover:bg-[#1F1F27] dark:hover:text-zinc-100'
              }`}
            >
              {category}
            </button>
          );
        })}
      </Card>

      {/* Catalog Grid */}
      {filteredSkills.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredSkills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              onViewDetails={onSelectSkill}
            />
          ))}
        </div>
      ) : (
        <Card className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500 dark:bg-white/[0.06] dark:text-zinc-400">
            <SearchX className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-zinc-950 dark:text-zinc-100">
            No matching listings found
          </h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Adjust your category filter or search query to view all peer skills.
          </p>
          <div className="mt-4 flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedCategory('All')}
            >
              Reset Category
            </Button>
            {searchQuery && (
              <Button variant="secondary" size="sm" onClick={onClearSearch}>
                Clear Search
              </Button>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
