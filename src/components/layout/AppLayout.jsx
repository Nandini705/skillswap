import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

export function AppLayout({
  activePage,
  onNavigate,
  activeMember,
  members,
  onSelectMember,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  theme,
  onToggleTheme,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-zinc-950 transition-colors duration-200 dark:bg-[#09090B] dark:text-zinc-100 flex flex-col">
      <Navbar
        activeMember={activeMember}
        members={members}
        onSelectMember={onSelectMember}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onNavigateDashboard={() => onNavigate('dashboard')}
        onToggleMobileMenu={() => setMobileMenuOpen(true)}
        notifications={notifications}
        onMarkAllRead={onMarkAllRead}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="flex flex-1">
        <Sidebar
          activePage={activePage}
          onNavigate={onNavigate}
          activeMember={activeMember}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
