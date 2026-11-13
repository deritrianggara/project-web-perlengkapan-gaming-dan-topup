
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { register, type Role } from "@/lib/auth";

const input =
  "mt-2 w-full border border-line bg-void px-4 py-3 text-ink placeholder:text-mute/60 focus:border-volt focus:outline-none";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [role, setRole] = useState<"buyer" | "seller">("buyer");
  const [error, setError] = useState("");

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm({ ...form, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      return setError("Password minimal 6 karakter.");
    }

    if (form.password !== form.confirm) {
      return setError("Konfirmasi password tidak sama.");
    }

    const res = register(
      form.name,
      form.email,
      form.password,
      role
    );

    if (!res.ok) return setError(res.error);

    router.push(role === "seller" ? "/seller" : "/pembeli");
  }

  return (
    <AuthShell
      title="Daftar akun"
      subtitle="Daftar untuk mulai top up dan belanja gear."
    >
      <form onSubmit={submit}>
        <label className="block text-sm text-mute">
          Nama lengkap
          <input
            required
            minLength={3}
            value={form.name}
            onChange={set("name")}
            placeholder="Nama kamu"
            className={input}
          />
        </label>

        <label className="mt-4 block text-sm text-mute">
          Email
          <input
            type="email"
            required
            value={form.email}
            onChange={set("email")}
            placeholder="nama@email.com"
            className={input}
          />
        </label>

        <label className="mt-4 block text-sm text-mute">
          Daftar sebagai
          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value as "buyer" | "seller")
            }
            className={input}
          >
            <option value="buyer">Pembeli</option>
            <option value="seller">Seller / Penjual</option>
          </select>
        </label>

        <label className="mt-4 block text-sm text-mute">
          Password
          <input
            type="password"
            required
            value={form.password}
            onChange={set("password")}
            placeholder="Minimal 6 karakter"
            className={input}
          />
        </label>

        <label className="mt-4 block text-sm text-mute">
          Ulangi password
          <input
            type="password"
            required
            value={form.confirm}
            onChange={set("confirm")}
            placeholder="Ulangi password"
            className={input}
          />
        </label>

        {error && (
          <p role="alert" className="mt-3 text-sm text-hot">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="chamfer-sm mt-6 w-full bg-hot px-6 py-3 font-semibold text-white transition hover:brightness-110"
        >
          Daftar
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-mute">
        Sudah punya akun?{" "}
        <Link
          href="/login"
          className="font-medium text-volt hover:underline"
        >
          Masuk
        </Link>
      </p>
    </AuthShell>
  );
}
