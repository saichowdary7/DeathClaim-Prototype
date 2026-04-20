import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "agent" | "manager" | "officer";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  token: string;
};

export const DEMO_ACCOUNTS: Array<{
  role: Role;
  label: string;
  email: string;
  password: string;
  name: string;
  avatar: string;
  description: string;
}> = [
  {
    role: "agent",
    label: "Call Agent",
    email: "agent@demo.com",
    password: "demo1234",
    name: "Priya Sharma",
    avatar: "PS",
    description: "Handle live calls, capture intimations, run AI co-pilot",
  },
  {
    role: "manager",
    label: "Claim Manager",
    email: "manager@demo.com",
    password: "demo1234",
    name: "Arjun Mehta",
    avatar: "AM",
    description: "Assign claims, monitor SLAs, approve and reject",
  },
  {
    role: "officer",
    label: "Intake Officer",
    email: "officer@demo.com",
    password: "demo1234",
    name: "Neha Kapoor",
    avatar: "NK",
    description: "Verify documents, communicate with claimants, process",
  },
];

type AuthCtx = {
  user: User | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  switchRole: (role: Role) => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const STORAGE_KEY = "dcms_user";

function makeToken(role: Role) {
  // Mock JWT-ish token
  const header = btoa(JSON.stringify({ alg: "demo", typ: "JWT" }));
  const payload = btoa(JSON.stringify({ role, iat: Date.now(), exp: Date.now() + 86400000 }));
  return `${header}.${payload}.demo-signature-${Math.random().toString(36).slice(2, 10)}`;
}

function buildUser(acc: (typeof DEMO_ACCOUNTS)[number]): User {
  return {
    id: acc.role,
    name: acc.name,
    email: acc.email,
    role: acc.role,
    avatar: acc.avatar,
    token: makeToken(acc.role),
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  const login = (email: string, password: string) => {
    const acc = DEMO_ACCOUNTS.find((a) => a.email === email && a.password === password);
    if (!acc) return { ok: false, error: "Invalid credentials. Try a demo account below." };
    const u = buildUser(acc);
    setUser(u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const switchRole = (role: Role) => {
    const acc = DEMO_ACCOUNTS.find((a) => a.role === role);
    if (!acc) return;
    const u = buildUser(acc);
    setUser(u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
  };

  if (!hydrated) return null;

  return <Ctx.Provider value={{ user, login, logout, switchRole }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used inside AuthProvider");
  return v;
}
