import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultData } from "./site-defaults";
import type { SiteData } from "./site-types";

const KEY = "crida_site_data_v1";
const AUTH_KEY = "crida_admin_session";
export const DEMO_EMAIL = "admin@cridaevents.demo";
export const DEMO_PASSWORD = "Crida@#2003";

type Ctx = {
  data: SiteData;
  update: <K extends keyof SiteData>(key: K, value: SiteData[K]) => void;
  reset: () => void;
  isAdmin: boolean;
  authReady: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const SiteCtx = createContext<Ctx | null>(null);

export function newId() {
  return Math.random().toString(36).slice(2, 10);
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setData({ ...defaultData, ...(JSON.parse(raw) as Partial<SiteData>) });
    } catch {
      /* ignore corrupt storage */
    }
    setIsAdmin(localStorage.getItem(AUTH_KEY) === "1");
    setAuthReady(true);
  }, []);

  const persist = (next: SiteData) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage full (large uploaded images) */
    }
  };

  const update = useCallback<Ctx["update"]>((key, value) => {
    setData((prev) => {
      const next = { ...prev, [key]: value };
      persist(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(KEY);
    setData(defaultData);
  }, []);

  const login = useCallback((email: string, password: string) => {
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      localStorage.setItem(AUTH_KEY, "1");
      setIsAdmin(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY);
    setIsAdmin(false);
  }, []);

  return (
    <SiteCtx.Provider value={{ data, update, reset, isAdmin, authReady, login, logout }}>
      {children}
    </SiteCtx.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteCtx);
  if (!ctx) throw new Error("useSite must be used inside SiteDataProvider");
  return ctx;
}

export function lines(text: string) {
  return text.split("\n").map((l) => l.trim()).filter(Boolean);
}

export function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
