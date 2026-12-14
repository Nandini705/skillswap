import React from 'react';
import {
  Calendar,
  Coins,
  Compass,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react';
import { PLATFORM_INFO, STUDENT_ROLL_NUMBER } from '../../data/mockData';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'marketplace', label: 'Skill Marketplace', icon: Compass },
  { id: 'sessions', label: 'My Sessions', icon: Calendar },
  { id: 'wallet', label: 'Credit Wallet', icon: Wallet },
  { id: 'mentor', label: 'Mentor Desk', icon: GraduationCap },
];

function SidebarContent({ activePage, onNavigate, activeMember, onCloseMobile }) {
  return (
    <div className="flex h-full flex-col justify-between px-3 py-5">
      <div>
        <p className="px-3 mb-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-400 dark:text-zinc-500">
          Workspace
        </p>

        <nav aria-label="Main navigation" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-violet-50 text-violet-700 ring-1 ring-violet-200/80 dark:bg-violet-500/12 dark:text-violet-300 dark:ring-1 dark:ring-violet-500/25'
                    : 'text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100'
                }`}
              >
                <Icon
                  className={`h-4.5 w-4.5 shrink-0 transition-colors ${
                    isActive
                      ? 'text-violet-600 dark:text-violet-400'
                      : 'text-zinc-400 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Summary & Verified Roll Number Card */}
      <div className="space-y-2.5 pt-4">
        <div className="rounded-2xl border border-violet-200/80 bg-violet-50/70 p-3.5 dark:border-violet-500/20 dark:bg-violet-500/[0.08]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-violet-900 dark:text-violet-200">
              Credit Balance
            </span>
            <Coins className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          </div>
          <p className="mt-1 font-display text-xl font-bold tabular-nums text-violet-700 dark:text-white">
            {activeMember.credits} Credits
          </p>
          <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
            {PLATFORM_INFO.tagline}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200/85 bg-zinc-50 px-3 py-2.5 dark:border-white/[0.08] dark:bg-[#141419]">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-400 dark:text-zinc-500">
              Roll Number
            </p>
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-0.5 font-mono text-xs font-semibold tracking-wider tabular-nums text-zinc-900 dark:text-zinc-100">
            {STUDENT_ROLL_NUMBER}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({
  activePage,
  onNavigate,
  activeMember,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-zinc-200/85 bg-white transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#0C0C0F]">
        <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          <SidebarContent
            activePage={activePage}
            onNavigate={onNavigate}
            activeMember={activeMember}
          />
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-zinc-950/40 backdrop-blur-[2px] dark:bg-black/70"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col border-r border-zinc-200 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0C0C0F]">
            <div className="flex h-16 items-center justify-between border-b border-zinc-200/80 px-4 dark:border-white/[0.08]">
              <span className="font-display text-base font-bold text-zinc-950 dark:text-white">
                {PLATFORM_INFO.name}
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SidebarContent
                activePage={activePage}
                onNavigate={onNavigate}
                activeMember={activeMember}
                onCloseMobile={onCloseMobile}
              />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
