
import { readStore, removeStore, useStore, writeStore } from "./storage";

export type Role = "buyer" | "seller" | "admin";

export type Session = {
  name: string;
  email: string;
  role: Role;
};

type User = {
  name: string;
  email: string;
  password: string;
  role?: Role;
};

type Result =
  | { ok: true; session: Session }
  | { ok: false; error: string };

const USERS_KEY = "k7_users";
const SESSION_KEY = "k7_session";

/** Akun contoh untuk demo */
export const demoAccounts = {
  buyer: {
    name: "Pembeli Demo",
    email: "pembeli@kelompok7.id",
    password: "pembeli123",
  },
  seller: {
    name: "Seller Demo",
    email: "seller@kelompok7.id",
    password: "seller123",
  },
  admin: {
    name: "Admin Kelompok7",
    email: "admin@kelompok7.id",
    password: "admin123",
  },
};

/** Mengambil semua akun dengan tetap mendukung data lama */
function allUsers(): User[] {
  const storedUsers = readStore<User[]>(USERS_KEY, []);

  return [
    { ...demoAccounts.buyer, role: "buyer" },
    { ...demoAccounts.seller, role: "seller" },
    ...storedUsers.map((user) => ({
      ...user,
      role: user.role ?? "buyer",
    })),
  ];
}

/** Registrasi akun Pembeli atau Seller */
export function register(
  name: string,
  email: string,
  password: string,
  role: "buyer" | "seller" = "buyer"
): Result {
  const mail = email.trim().toLowerCase();

  if (!name.trim() || !mail || !password) {
    return { ok: false, error: "Semua data wajib diisi." };
  }

  if (allUsers().some((u) => u.email === mail) ||
      demoAccounts.admin.email === mail) {
    return { ok: false, error: "Email sudah terdaftar." };
  }

  const user: User = {
    name: name.trim(),
    email: mail,
    password,
    role,
  };

  writeStore(USERS_KEY, [
    ...readStore<User[]>(USERS_KEY, []),
    user,
  ]);

  const session: Session = {
    name: user.name,
    email: user.email,
    role,
  };

  writeStore(SESSION_KEY, session);

  return { ok: true, session };
}

/** Login berdasarkan role */
export function login(
  role: Role,
  email: string,
  password: string
): Result {
  const mail = email.trim().toLowerCase();

  const pool: User[] =
    role === "admin"
      ? [{ ...demoAccounts.admin, role: "admin" }]
      : allUsers().filter((user) => user.role === role);

  const user = pool.find(
    (u) => u.email === mail && u.password === password
  );

  if (!user) {
    return {
      ok: false,
      error: "Email atau password salah.",
    };
  }

  const session: Session = {
    name: user.name,
    email: user.email,
    role,
  };

  writeStore(SESSION_KEY, session);

  return { ok: true, session };
}

export function logout() {
  removeStore(SESSION_KEY);
}

export function useSession() {
  const { value, ready } = useStore<Session | null>(
    SESSION_KEY,
    null
  );

  return {
    session: value,
    ready,
  };
}
