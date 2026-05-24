// Lightweight localStorage-based persistence layer (SQLite-equivalent for the web).
// Stores: users, current session, progress per user.

const KEY_USERS = "alh:users";
const KEY_SESSION = "alh:session";
const KEY_PROGRESS = "alh:progress"; // map<email, ProgressMap>

export interface StoredUser {
  name: string;
  email: string;
  password: string; // demo only — plaintext, NEVER do this in production
  createdAt: number;
}

export interface LessonProgress {
  bestScore: number; // percentage 0-100
  completed: boolean;
  attempts: number;
  lastAttemptAt: number;
}

export type ProgressMap = Record<string, LessonProgress>;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function isBrowser() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

// ---------- Users ----------
export function getUsers(): StoredUser[] {
  if (!isBrowser()) return [];
  return safeParse<StoredUser[]>(localStorage.getItem(KEY_USERS), []);
}

export function saveUsers(users: StoredUser[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEY_USERS, JSON.stringify(users));
}

export function findUser(email: string): StoredUser | undefined {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

// ---------- Session ----------
export function getSessionEmail(): string | null {
  if (!isBrowser()) return null;
  return localStorage.getItem(KEY_SESSION);
}

export function setSession(email: string | null) {
  if (!isBrowser()) return;
  if (email) localStorage.setItem(KEY_SESSION, email);
  else localStorage.removeItem(KEY_SESSION);
}

// ---------- Progress ----------
export function getAllProgress(): Record<string, ProgressMap> {
  if (!isBrowser()) return {};
  return safeParse<Record<string, ProgressMap>>(localStorage.getItem(KEY_PROGRESS), {});
}

export function getProgress(email: string): ProgressMap {
  return getAllProgress()[email] ?? {};
}

export function setLessonProgress(email: string, lessonId: string, score: number) {
  if (!isBrowser()) return;
  const all = getAllProgress();
  const userProgress = all[email] ?? {};
  const existing = userProgress[lessonId];
  const bestScore = Math.max(existing?.bestScore ?? 0, score);
  userProgress[lessonId] = {
    bestScore,
    completed: bestScore >= 70,
    attempts: (existing?.attempts ?? 0) + 1,
    lastAttemptAt: Date.now(),
  };
  all[email] = userProgress;
  localStorage.setItem(KEY_PROGRESS, JSON.stringify(all));
}