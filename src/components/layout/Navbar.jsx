import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Check,
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

export function Navbar({
  activeMember,
  members,
  onSelectMember,
  searchQuery,
  onSearchChange,
  onNavigateDashboard,
  onToggleMobileMenu,
  notifications,
  onMarkAllRead,
  theme,
  onToggleTheme,
}) {
  const [memberMenuOpen, setMemberMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const memberRef = useRef(null);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const isDark = theme === 'dark';

  useEffect(() => {
    function handleOutsideClick(event) {
      if (memberRef.current && !memberRef.current.contains(event.target)) {
        setMemberMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMemberMenuOpen(false);
        setNotifOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/85 bg-white/85 backdrop-blur-md transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#0C0C0F]/85">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Mobile drawer trigger + SkillSwap Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#15151A] dark:text-zinc-300 dark:hover:bg-[#1C1C23] dark:hover:text-white lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNavigateDashboard}
            className="flex items-center gap-2.5 text-left focus:outline-none group cursor-pointer"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white ring-1 ring-inset ring-white/20 shadow-xs transition-transform duration-150 group-hover:scale-[1.03]">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div className="leading-tight">
              <span className="font-display text-base font-bold tracking-tight text-zinc-950 dark:text-white block">
                SkillSwap
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Peer Skill Exchange
              </span>
            </div>
          </button>
        </div>

        {/* Center: Search bar */}
        <div className="flex-1 max-w-md mx-2 hidden sm:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search skills, mentors, or categories..."
              aria-label="Search skills, mentors, or categories"
              className="w-full rounded-xl border border-zinc-200/90 bg-zinc-100/70 py-2 pl-10 pr-9 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-3 focus:ring-violet-500/15 dark:border-white/[0.08] dark:bg-[#15151A] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-violet-500/60 dark:focus:bg-[#18181F]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:bg-zinc-200/70 hover:text-zinc-700 dark:text-zinc-500 dark:hover:bg-white/[0.08] dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Theme toggle + Notification icon + Demo member profile switcher */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme Toggle (Sun for Light Mode, Moon for Dark Mode) */}
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Dark Mode active — click for Light Mode' : 'Light Mode active — click for Dark Mode'}
            onClick={onToggleTheme}
            className="inline-flex h-9 items-center gap-0.5 rounded-xl border border-zinc-200/90 bg-zinc-100/80 p-1 transition hover:border-zinc-300 dark:border-white/[0.08] dark:bg-[#15151A] dark:hover:border-white/[0.15] cursor-pointer"
          >
            <span
              className={`flex h-6.5 w-6.5 items-center justify-center rounded-lg transition-all duration-150 ${
                !isDark
                  ? 'bg-white text-amber-500 shadow-xs ring-1 ring-zinc-200/80'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </span>
            <span
              className={`flex h-6.5 w-6.5 items-center justify-center rounded-lg transition-all duration-150 ${
                isDark
                  ? 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/35'
                  : 'text-zinc-400 hover:text-zinc-700'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setMemberMenuOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 transition hover:bg-zinc-50 hover:text-violet-600 dark:border-white/[0.08] dark:bg-[#15151A] dark:text-zinc-300 dark:hover:bg-[#1C1C23] dark:hover:text-violet-300 cursor-pointer"
            >
              <Bell className="h-4.5 w-4.5" />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-500 ring-2 ring-white dark:ring-[#15151A]" />
              )}
            </button>

            {notifOpen && (
              <div className="fixed left-4 right-4 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl z-40 dark:border-white/[0.1] dark:bg-[#16161C] dark:shadow-[0_16px_40px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-100 dark:border-white/[0.07]">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-xs font-medium text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="mt-1 max-h-72 overflow-y-auto space-y-1">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-xl px-3 py-2.5 transition ${
                        item.unread
                          ? 'bg-violet-50/70 dark:bg-violet-500/10'
                          : 'bg-transparent hover:bg-zinc-50 dark:hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.title}
                        </p>
                        <span className="shrink-0 text-[11px] text-zinc-400 dark:text-zinc-500">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Demo Member Profile & Dropdown Switcher */}
          <div className="relative" ref={memberRef}>
            <button
              type="button"
              onClick={() => {
                setMemberMenuOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-haspopup="listbox"
              aria-expanded={memberMenuOpen}
              className="flex items-center gap-2.5 rounded-xl border border-zinc-200/90 bg-white py-1.5 pl-2 pr-2.5 text-left transition hover:border-violet-300 hover:bg-zinc-50/70 dark:border-white/[0.08] dark:bg-[#15151A] dark:hover:border-violet-500/40 dark:hover:bg-[#1B1B22] cursor-pointer"
            >
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${activeMember.avatarColor}`}
              >
                {activeMember.initials}
              </div>
              <div className="hidden md:block leading-tight">
                <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {activeMember.name}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 max-w-[155px] truncate">
                  {activeMember.role}
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-zinc-400 dark:text-zinc-500 transition-transform duration-150 ${
                  memberMenuOpen ? 'rotate-180 text-violet-600 dark:text-violet-400' : ''
                }`}
              />
            </button>

            {memberMenuOpen && (
              <div
                role="listbox"
                aria-label="Switch demo member"
                className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl z-40 dark:border-white/[0.1] dark:bg-[#16161C] dark:shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
              >
                <div className="px-3 py-2 border-b border-zinc-100 dark:border-white/[0.07]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Switch Demo Member
                  </p>
                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">
                    Preview dashboard as different students
                  </p>
                </div>

                <div className="mt-1.5 space-y-1">
                  {members.map((member) => {
                    const isSelected = member.id === activeMember.id;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onSelectMember(member.id);
                          setMemberMenuOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                          isSelected
                            ? 'bg-violet-50 text-violet-950 dark:bg-violet-500/15 dark:text-white'
                            : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-white/[0.04]'
                        }`}
                      >
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${member.avatarColor}`}
                        >
                          {member.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold truncate text-zinc-900 dark:text-zinc-100">
                            {member.name}
                          </p>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                            {member.role}
                          </p>
                        </div>
                        {isSelected && (
                          <Check className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compact search bar row on extra-small screens */}
      <div className="border-t border-zinc-200/70 bg-white/95 px-4 py-2 sm:hidden dark:border-white/[0.07] dark:bg-[#0C0C0F]/95">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search skills or mentors..."
            aria-label="Search skills or mentors"
            className="w-full rounded-xl border border-zinc-200/90 bg-zinc-100/70 py-1.5 pl-9 pr-8 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-400 focus:bg-white focus:outline-none dark:border-white/[0.08] dark:bg-[#15151A] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-violet-500/60"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-200 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
