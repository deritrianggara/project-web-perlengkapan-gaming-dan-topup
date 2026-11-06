/**
 * Penyimpanan dummy berbasis localStorage.
 * Nanti saat backend/database sudah ada, cukup ganti isi file lib/auth.ts, cart.ts, dan orders.ts
 * dengan pemanggilan API. Halaman-halamannya tidak perlu diubah banyak.
 */
import { useMemo, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb); // sinkron antar tab
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function notify() {
  listeners.forEach((l) => l());
}

export function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStore<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
  notify();
}

export function removeStore(key: string) {
  localStorage.removeItem(key);
  notify();
}

/** `ready` bernilai false di server dan saat hydration, jadi tidak ada hydration mismatch. */
export function useStore<T>(key: string, fallback: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key) ?? "",
    () => null,
  );
  const ready = raw !== null;
  const value = useMemo(() => {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }, [raw, fallback]);
  return { value, ready };
}
