// Simple local-storage auth context. No Firebase, no backend.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  findUser,
  getSessionEmail,
  getUsers,
  saveUsers,
  setSession,
  type StoredUser,
} from "./storage";

interface AuthContextValue {
  user: StoredUser | null;
  ready: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  signup: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [ready, setReady] = useState(false);

  // Hydrate from localStorage on mount (browser only).
  useEffect(() => {
    const email = getSessionEmail();
    if (email) {
      const u = findUser(email);
      if (u) setUser(u);
    }
    setReady(true);
  }, []);

  const login = useCallback((email: string, password: string) => {
    const u = findUser(email);
    if (!u) return { ok: false, error: "No account found for that email." };
    if (u.password !== password) return { ok: false, error: "Incorrect password." };
    setSession(u.email);
    setUser(u);
    return { ok: true };
  }, []);

  const signup = useCallback((name: string, email: string, password: string) => {
    if (!name.trim() || !email.trim() || !password) {
      return { ok: false, error: "Please fill in all fields." };
    }
    if (password.length < 4) return { ok: false, error: "Password must be at least 4 characters." };
    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "An account with that email already exists." };
    }
    const newUser: StoredUser = { name: name.trim(), email: email.trim(), password, createdAt: Date.now() };
    saveUsers([...users, newUser]);
    setSession(newUser.email);
    setUser(newUser);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setSession(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, ready, login, signup, logout }), [user, ready, login, signup, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}