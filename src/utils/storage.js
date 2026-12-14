import { DEMO_MEMBERS, RECOMMENDED_SKILLS } from '../data/mockData';

export const STORAGE_KEYS = {
  ACTIVE_MEMBER_ID: 'skillswap_active_member_id',
  MEMBERS: 'skillswap_members',
  SKILLS: 'skillswap_skills',
  SESSIONS: 'skillswap_sessions',
  TRANSACTIONS: 'skillswap_transactions',
  THEME: 'skillswap_theme',
};

/**
 * Reads the persisted UI theme ('dark' | 'light'), defaulting to 'dark'.
 */
export function getSavedTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.THEME);
    if (raw === 'light' || raw === '"light"') return 'light';
    return 'dark';
  } catch {
    return 'dark';
  }
}

/**
 * Persists the selected UI theme ('dark' | 'light') in localStorage.
 */
export function saveTheme(theme) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEYS.THEME,
      theme === 'light' ? 'light' : 'dark'
    );
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

/**
 * Safely reads and parses a JSON value from localStorage.
 */
export function getStorageItem(key, fallbackValue) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallbackValue;
    return JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
}

/**
 * Safely serializes and stores a value in localStorage.
 */
export function setStorageItem(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

/**
 * Seeds initial localStorage buckets so future stages (marketplace, booking,
 * credit wallet, mentor desk) can read and extend persisted client data cleanly.
 */
export function initializeAppStorage() {
  if (typeof window === 'undefined') {
    return {
      activeMemberId: DEMO_MEMBERS[0].id,
      members: DEMO_MEMBERS,
      skills: RECOMMENDED_SKILLS,
      sessions: [],
      transactions: [],
    };
  }

  const existingMembers = getStorageItem(STORAGE_KEYS.MEMBERS, null);
  const members =
    Array.isArray(existingMembers) && existingMembers.length > 0
      ? existingMembers
      : DEMO_MEMBERS;

  if (!existingMembers) {
    setStorageItem(STORAGE_KEYS.MEMBERS, DEMO_MEMBERS);
  }

  const existingSkills = getStorageItem(STORAGE_KEYS.SKILLS, null);
  const skills =
    Array.isArray(existingSkills) && existingSkills.length > 0
      ? existingSkills
      : RECOMMENDED_SKILLS;

  if (!existingSkills) {
    setStorageItem(STORAGE_KEYS.SKILLS, RECOMMENDED_SKILLS);
  }

  const existingSessions = getStorageItem(STORAGE_KEYS.SESSIONS, null);
  const sessions = Array.isArray(existingSessions) ? existingSessions : [];
  if (!existingSessions) {
    setStorageItem(STORAGE_KEYS.SESSIONS, []);
  }

  const existingTransactions = getStorageItem(STORAGE_KEYS.TRANSACTIONS, null);
  const transactions = Array.isArray(existingTransactions)
    ? existingTransactions
    : [];
  if (!existingTransactions) {
    setStorageItem(STORAGE_KEYS.TRANSACTIONS, []);
  }

  const storedMemberId = getStorageItem(
    STORAGE_KEYS.ACTIVE_MEMBER_ID,
    DEMO_MEMBERS[0].id
  );
  const validMember = members.some((m) => m.id === storedMemberId)
    ? storedMemberId
    : members[0].id;

  setStorageItem(STORAGE_KEYS.ACTIVE_MEMBER_ID, validMember);

  return {
    activeMemberId: validMember,
    members,
    skills,
    sessions,
    transactions,
  };
}
