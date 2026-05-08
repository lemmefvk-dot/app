"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

/* ── Types ── */
interface UserData {
  username: string;
  level: number;
  xp: number;
  coins: number;
  streak: number;
  hearts: number;
  completedLessons: number[];
  starsByLesson: Record<number, number>;
  lastRewardClaimed?: string; // ISO string
  bio?: string;
  avatar?: string; // Base64 or URL
}

interface AuthContextType {
  user: UserData | null;
  isLoggedIn: boolean;
  login: (username: string, password: string) => boolean;
  signup: (username: string, password: string) => boolean;
  logout: () => void;
  completeLesson: (lessonId: number, stars?: number) => void;
  isLessonCompleted: (lessonId: number) => boolean;
  getNextLesson: () => number;
  spendCoins: (amount: number) => boolean;
  socialLogin: (provider: string) => void;
  guestLogin: () => void;
  claimDailyReward: () => boolean;
  updateProfile: (data: Partial<UserData>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

const STORAGE_KEY = "luki_user";
const ACCOUNTS_KEY = "luki_accounts";

function loadUser(): UserData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function saveUser(user: UserData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function loadAccounts(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveAccounts(accounts: Record<string, string>) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function makeNewUser(username: string): UserData {
  return {
    username,
    level: 1,
    xp: 0,
    coins: 100,
    streak: 1,
    hearts: 5,
    completedLessons: [],
    starsByLesson: {},
  };
}

/* ── Lesson order: defines the global unlock sequence ── */
const LESSON_ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setUser(loadUser());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (user) saveUser(user);
  }, [user]);

  const login = (username: string, password: string): boolean => {
    const accounts = loadAccounts();
    if (accounts[username] && accounts[username] === password) {
      // Load existing user data or create fresh
      const existingRaw = localStorage.getItem(`luki_profile_${username}`);
      const existing = existingRaw ? JSON.parse(existingRaw) : makeNewUser(username);
      setUser(existing);
      saveUser(existing);
      return true;
    }
    return false;
  };

  const signup = (username: string, password: string): boolean => {
    const accounts = loadAccounts();
    if (accounts[username]) return false; // already exists
    accounts[username] = password;
    saveAccounts(accounts);
    const newUser = makeNewUser(username);
    setUser(newUser);
    saveUser(newUser);
    localStorage.setItem(`luki_profile_${username}`, JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    if (user) {
      localStorage.setItem(`luki_profile_${user.username}`, JSON.stringify(user));
    }
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  const completeLesson = (lessonId: number, stars: number = 3) => {
    if (!user) return;
    if (user.completedLessons.includes(lessonId)) return;

    const xpGain = stars === 3 ? 30 : stars === 2 ? 20 : 10;
    const coinGain = stars === 3 ? 15 : stars === 2 ? 10 : 5;
    const newXp = user.xp + xpGain;
    const newLevel = Math.floor(newXp / 100) + 1;

    const updated: UserData = {
      ...user,
      completedLessons: [...user.completedLessons, lessonId],
      starsByLesson: { ...user.starsByLesson, [lessonId]: stars },
      xp: newXp,
      coins: user.coins + coinGain,
      level: newLevel,
    };
    setUser(updated);
    if (updated.username) {
      localStorage.setItem(`luki_profile_${updated.username}`, JSON.stringify(updated));
    }
  };

  const isLessonCompleted = (lessonId: number): boolean => {
    return user?.completedLessons.includes(lessonId) || false;
  };

  const getNextLesson = (): number => {
    if (!user) return LESSON_ORDER[0];
    for (const id of LESSON_ORDER) {
      if (!user.completedLessons.includes(id)) return id;
    }
    return LESSON_ORDER[LESSON_ORDER.length - 1];
  };

  const spendCoins = (amount: number): boolean => {
    if (!user || user.coins < amount) return false;
    setUser({ ...user, coins: user.coins - amount });
    return true;
  };

  const socialLogin = (provider: string) => {
    // Simulate finding or creating a social user
    const username = `${provider}_User`;
    const existingRaw = localStorage.getItem(`luki_profile_${username}`);
    const data = existingRaw ? JSON.parse(existingRaw) : makeNewUser(username);
    setUser(data);
    saveUser(data);
  };

  const claimDailyReward = (): boolean => {
    if (!user) return false;
    const now = new Date();
    if (user.lastRewardClaimed) {
      const lastClaim = new Date(user.lastRewardClaimed);
      const hoursDiff = (now.getTime() - lastClaim.getTime()) / (1000 * 60 * 60);
      if (hoursDiff < 24) return false; // Not ready yet
    }
    
    const reward = 50;
    const updated = {
      ...user,
      coins: user.coins + reward,
      lastRewardClaimed: now.toISOString()
    };
    setUser(updated);
    return true;
  };

  const updateProfile = (data: Partial<UserData>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    if (updated.username) {
       // Also update the account mapping if username changed
       if (data.username && data.username !== user.username) {
         const accounts = loadAccounts();
         const password = accounts[user.username];
         delete accounts[user.username];
         accounts[data.username] = password;
         saveAccounts(accounts);
         localStorage.removeItem(`luki_profile_${user.username}`);
       }
       localStorage.setItem(`luki_profile_${updated.username}`, JSON.stringify(updated));
    }
  };

  const guestLogin = () => {
    const username = "Guest";
    const existingRaw = localStorage.getItem(`luki_profile_${username}`);
    const data = existingRaw ? JSON.parse(existingRaw) : makeNewUser(username);
    setUser(data);
    saveUser(data);
  };

  if (!loaded) {
    return <div style={{ minHeight: "100vh", background: "var(--bg)" }} />;
  }

  return (
    <AuthContext.Provider value={{
      user, isLoggedIn: !!user,
      login, signup, logout,
      completeLesson, isLessonCompleted, getNextLesson, spendCoins, socialLogin, guestLogin, claimDailyReward, updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}
