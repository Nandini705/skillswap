import React, { useEffect, useMemo, useState } from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { SkillDetailModal } from './components/dashboard/SkillDetailModal';
import { DashboardPage } from './pages/DashboardPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { MySessionsPage } from './pages/MySessionsPage';
import { CreditWalletPage } from './pages/CreditWalletPage';
import { MentorDeskPage } from './pages/MentorDeskPage';
import { INITIAL_NOTIFICATIONS } from './data/mockData';
import {
  STORAGE_KEYS,
  getSavedTheme,
  initializeAppStorage,
  saveTheme,
  setStorageItem,
} from './utils/storage';

export function App() {
  const initialData = useMemo(() => initializeAppStorage(), []);

  const [members] = useState(initialData.members);
  const [skills] = useState(initialData.skills);
  const [activeMemberId, setActiveMemberId] = useState(
    initialData.activeMemberId
  );
  const [activePage, setActivePage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [theme, setTheme] = useState(() => getSavedTheme());

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    saveTheme(theme);
  }, [theme]);

  const activeMember =
    members.find((m) => m.id === activeMemberId) || members[0];

  function handleSelectMember(memberId) {
    setActiveMemberId(memberId);
    setStorageItem(STORAGE_KEYS.ACTIVE_MEMBER_ID, memberId);
  }

  function handleMarkAllRead() {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  }

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function renderPage() {
    switch (activePage) {
      case 'marketplace':
        return (
          <MarketplacePage
            skills={skills}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onSelectSkill={setSelectedSkill}
          />
        );
      case 'sessions':
        return (
          <MySessionsPage
            activeMember={activeMember}
            onNavigate={setActivePage}
          />
        );
      case 'wallet':
        return (
          <CreditWalletPage
            activeMember={activeMember}
            onNavigate={setActivePage}
          />
        );
      case 'mentor':
        return (
          <MentorDeskPage
            activeMember={activeMember}
            onNavigate={setActivePage}
          />
        );
      case 'dashboard':
      default:
        return (
          <DashboardPage
            activeMember={activeMember}
            skills={skills}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onNavigate={setActivePage}
            onSelectSkill={setSelectedSkill}
          />
        );
    }
  }

  return (
    <>
      <AppLayout
        activePage={activePage}
        onNavigate={setActivePage}
        activeMember={activeMember}
        members={members}
        onSelectMember={handleSelectMember}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      >
        {renderPage()}
      </AppLayout>

      <SkillDetailModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
        onGoToMarketplace={
          activePage !== 'marketplace'
            ? () => setActivePage('marketplace')
            : null
        }
      />
    </>
  );
}

export default App;
