import { readStore, removeStore, useStore, writeStore } from "./storage";

export type Role = "buyer" | "admin";
export type Session = { name: string; email: string; role: Role };
type User = { name: string; email: string; password: string };
type Result = { ok: true; session: Session } | { ok: false; error: string };

const USERS_KEY = "k7_users";
const SESSION_KEY = "k7_session";

/** Akun contoh agar bisa langsung login saat demo. Password disimpan polos hanya karena ini dummy. */
export const demoAccounts = {
  buyer: { name: "Pembeli Demo", email: "pembeli@kelompok7.id", password: "pembeli123" },
  admin: { name: "Admin Kelompok7", email: "admin@kelompok7.id", password: "admin123" },
};

function allBuyers(): User[] {
  return [demoAccounts.buyer, ...readStore<User[]>(USERS_KEY, [])];
}

export function register(name: string, email: string, password: string): Result {
  const mail = email.trim().toLowerCase();
  if (allBuyers().some((u) => u.email === mail)) return { ok: false, error: "Email sudah terdaftar." };
  const user = { name: name.trim(), email: mail, password };
  writeStore(USERS_KEY, [...readStore<User[]>(USERS_KEY, []), user]);
  const session: Session = { name: user.name, email: user.email, role: "buyer" };
  writeStore(SESSION_KEY, session);
  return { ok: true, session };
}

export function login(role: Role, email: string, password: string): Result {
  const mail = email.trim().toLowerCase();
  const pool = role === "admin" ? [demoAccounts.admin] : allBuyers();
  const user = pool.find((u) => u.email === mail && u.password === password);
  if (!user) return { ok: false, error: "Email atau password salah." };
  const session: Session = { name: user.name, email: user.email, role };
  writeStore(SESSION_KEY, session);
  return { ok: true, session };
}

export function logout() {
  removeStore(SESSION_KEY);
}

export function useSession() {
  const { value, ready } = useStore<Session | null>(SESSION_KEY, null);
  return { session: value, ready };
}
