import React from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-violet-600 text-white hover:bg-violet-700 active:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500 dark:active:bg-violet-700 shadow-[0_1px_0_0_rgba(255,255,255,0.18)_inset,0_1px_2px_rgba(9,9,11,0.15)] border border-transparent',
  secondary:
    'bg-violet-50 text-violet-700 hover:bg-violet-100 border border-violet-200/80 dark:bg-violet-500/12 dark:text-violet-300 dark:border-violet-500/25 dark:hover:bg-violet-500/20',
  outline:
    'bg-white text-zinc-700 hover:bg-zinc-50 hover:border-zinc-300 border border-zinc-200/90 shadow-2xs dark:bg-[#17171C] dark:text-zinc-200 dark:border-white/[0.1] dark:hover:bg-[#1E1E25] dark:hover:border-white/[0.16]',
  ghost:
    'bg-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100 border border-transparent',
};

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
  md: 'px-4 py-2 text-sm gap-2 rounded-xl',
  lg: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 disabled:pointer-events-none disabled:opacity-50 cursor-pointer ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
