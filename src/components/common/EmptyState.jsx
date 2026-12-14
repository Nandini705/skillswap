import React from 'react';
import { Card } from './Card';
import { Button } from './Button';

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  badgeText,
}) {
  return (
    <Card className="flex flex-col items-center justify-center text-center py-12 px-6">
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-200/80 bg-violet-50 text-violet-600 dark:border-violet-500/25 dark:bg-violet-500/12 dark:text-violet-300">
          <Icon className="h-6 w-6" />
        </div>
      )}
      {badgeText && (
        <span className="mb-2.5 inline-flex items-center rounded-full border border-purple-200/80 bg-purple-50 px-2.5 py-0.5 text-xs font-medium text-purple-700 dark:border-purple-500/25 dark:bg-purple-500/12 dark:text-purple-300">
          {badgeText}
        </span>
      )}
      <h3 className="font-display text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </Card>
  );
}
