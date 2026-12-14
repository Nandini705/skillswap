import React from 'react';

export function Card({
  children,
  className = '',
  hoverable = false,
  padding = 'p-5',
  ...props
}) {
  return (
    <div
      className={`rounded-2xl border border-zinc-200/90 bg-white shadow-[0_1px_2px_rgba(9,9,11,0.04),0_4px_12px_rgba(9,9,11,0.02)] dark:border-white/[0.08] dark:bg-[#121216] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset,0_8px_24px_rgba(0,0,0,0.35)] ${
        hoverable
          ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-[0_8px_24px_rgba(124,58,237,0.08)] dark:hover:border-violet-500/40 dark:hover:shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset,0_12px_28px_rgba(0,0,0,0.5)]'
          : 'transition-colors duration-200'
      } ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
