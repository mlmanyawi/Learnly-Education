import { useState, useEffect } from "react";
import { syncUserDataToCloud, type UserCloudData } from "./firebase";

export const LOCAL_STORAGE_KEY = "learnly_app_user_state_v2";

export interface LocalUserState {
  xp: number;
  streak: number;
  level: number;
  completedLessons: string[];
  bookmarks: string[];
  accent: string;
  fontId: string;
  themeMode: "light" | "dark";
  uniformFont: boolean;
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  notes: { id: string; subject: string; title: string; body: string; date: string }[];
}

export const DEFAULT_LOCAL_STATE: LocalUserState = {
  xp: 340,
  streak: 5,
  level: 3,
  completedLessons: [],
  bookmarks: [],
  accent: "ember",
  fontId: "editorial",
  themeMode: "dark",
  uniformFont: false,
  hapticsEnabled: true,
  soundEnabled: true,
  notes: [],
};

export function loadLocalState(): LocalUserState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_LOCAL_STATE, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.error("Failed to load local state:", e);
  }
  return DEFAULT_LOCAL_STATE;
}

export function saveLocalState(state: Partial<LocalUserState>) {
  try {
    const current = loadLocalState();
    const updated = { ...current, ...state };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Failed to save local state:", e);
  }
}

/** Hook for live online/offline network status */
export function useNetworkStatus(): boolean {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}

/** Sync local changes to cloud if online and authenticated */
export async function syncLocalStateToCloud(uid: string, state: LocalUserState) {
  if (!uid || !navigator.onLine) return;
  const cloudData: Partial<UserCloudData> = {
    uid,
    xp: state.xp,
    streak: state.streak,
    level: state.level,
    completedLessons: state.completedLessons,
    bookmarks: state.bookmarks,
    accent: state.accent,
    fontId: state.fontId,
    themeMode: state.themeMode,
  };
  await syncUserDataToCloud(uid, cloudData);
}
