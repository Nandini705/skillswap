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
 * Non-destructively merges default catalog offers into a user's stored skills.
 * Preserves existing user-created offers, ratings, review counts, and edits,
 * while backfilling missing metadata (e.g. availableSlots) and appending new offers.
 */
export function mergeSeededSkills(existingSkills, seededSkills) {
  if (!Array.isArray(existingSkills) || existingSkills.length === 0) {
    return seededSkills.map((skill) => ({ ...skill }));
  }

  const seededById = new Map(seededSkills.map((skill) => [skill.id, skill]));
  let hasChanges = false;

  const merged = existingSkills.map((skill) => {
    const seeded = skill && skill.id ? seededById.get(skill.id) : null;
    if (!seeded) return skill;

    const needsSlots =
      !Array.isArray(skill.availableSlots) || skill.availableSlots.length === 0;
    const needsLevel = !skill.level && seeded.level;
    const needsDuration = !skill.duration && seeded.duration;
    const needsTopics =
      (!Array.isArray(skill.topics) || skill.topics.length === 0) &&
      Array.isArray(seeded.topics);

    if (!needsSlots && !needsLevel && !needsDuration && !needsTopics) {
      return skill;
    }

    hasChanges = true;
    return {
      ...skill,
      ...(needsSlots ? { availableSlots: [...seeded.availableSlots] } : {}),
      ...(needsLevel ? { level: seeded.level } : {}),
      ...(needsDuration ? { duration: seeded.duration } : {}),
      ...(needsTopics ? { topics: [...seeded.topics] } : {}),
    };
  });

  const existingIds = new Set(merged.map((skill) => skill?.id).filter(Boolean));
  for (const seeded of seededSkills) {
    if (!existingIds.has(seeded.id)) {
      merged.push({ ...seeded });
      hasChanges = true;
    }
  }

  return hasChanges ? merged : existingSkills;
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

  if (!Array.isArray(existingMembers) || existingMembers.length === 0) {
    setStorageItem(STORAGE_KEYS.MEMBERS, DEMO_MEMBERS);
  }

  const existingSkills = getStorageItem(STORAGE_KEYS.SKILLS, null);
  const skills = mergeSeededSkills(existingSkills, RECOMMENDED_SKILLS);

  if (
    !Array.isArray(existingSkills) ||
    existingSkills.length === 0 ||
    skills !== existingSkills
  ) {
    setStorageItem(STORAGE_KEYS.SKILLS, skills);
  }

  const existingSessions = getStorageItem(STORAGE_KEYS.SESSIONS, null);
  const sessions = Array.isArray(existingSessions) ? existingSessions : [];
  if (!Array.isArray(existingSessions)) {
    setStorageItem(STORAGE_KEYS.SESSIONS, []);
  }

  const existingTransactions = getStorageItem(STORAGE_KEYS.TRANSACTIONS, null);
  const transactions = Array.isArray(existingTransactions)
    ? existingTransactions
    : [];
  if (!Array.isArray(existingTransactions)) {
    setStorageItem(STORAGE_KEYS.TRANSACTIONS, []);
  }

  const storedMemberId = getStorageItem(
    STORAGE_KEYS.ACTIVE_MEMBER_ID,
    DEMO_MEMBERS[0].id
  );
  const validMember = members.some((m) => m.id === storedMemberId)
    ? storedMemberId
    : members[0].id;

  if (storedMemberId !== validMember) {
    setStorageItem(STORAGE_KEYS.ACTIVE_MEMBER_ID, validMember);
  } else if (window.localStorage.getItem(STORAGE_KEYS.ACTIVE_MEMBER_ID) === null) {
    setStorageItem(STORAGE_KEYS.ACTIVE_MEMBER_ID, validMember);
  }

  return {
    activeMemberId: validMember,
    members,
    skills,
    sessions,
    transactions,
  };
}
