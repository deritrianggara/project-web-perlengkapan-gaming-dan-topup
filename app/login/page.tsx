
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { demoAccounts, login, type Role } from "@/lib/auth";

const input =
  "mt-2 w-full border border-line bg-void px-4 py-3 text-ink placeholder:text-mute/60 focus:border-volt focus:outline-none";

export default function LoginPage() {
  const router = useRouter();

  const [role, setRole] = useState<Role>("buyer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const res = login(role, email, password);

    if (!res.ok) return setError(res.error);

    if (role === "admin") {
      router.push("/admin");
    } else if (role === "seller") {
      router.push("/seller");
    } else {
      router.push("/pembeli");
    }
  }

  function pickRole(r: Role) {
    setRole(r);
    setError("");
    setEmail("");
    setPassword("");
  }

  const demo = demoAccounts[role];

  const roleLabel = {
    buyer: "Pembeli",
    seller: "Seller",
    admin: "Admin",
  };

  return (
    <AuthShell
      title="Masuk"
      subtitle="Pilih masuk sebagai pembeli, seller, atau admin."
    >
      <div
        role="tablist"
        aria-label="Masuk sebagai"
        className="grid grid-cols-3 gap-2"
      >
        {(
          [
            ["buyer", "Pembeli"],
            ["seller", "Seller"],
            ["admin", "Admin"],
          ] as const
        ).map(([r, label]) => (
          <button
            key={r}
            type="button"
            role="tab"
            aria-selected={role === r}
            onClick={() => pickRole(r)}
            className={`chamfer-sm px-3 py-3 text-sm font-semibold transition ${
              role === r
                ? "bg-hot text-white"
                : "border border-line bg-void text-mute hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="mt-5">
        <label className="block text-sm text-mute">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            className={input}
          />
        </label>

        <label className="mt-4 block text-sm text-mute">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password"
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
          Masuk sebagai {roleLabel[role]}
        </button>
      </form>

      <div className="mt-5 border border-dashed border-line p-4 text-sm">
        <p className="text-mute">
          Akun demo {roleLabel[role].toLowerCase()}:
        </p>

        <p className="mt-1 font-display">
          {demo.email} / {demo.password}
        </p>

        <button
          type="button"
          onClick={() => {
            setEmail(demo.email);
            setPassword(demo.password);
            setError("");
          }}
          className="mt-2 text-volt hover:underline"
        >
          Isi otomatis
        </button>
      </div>

      {role !== "admin" && (
        <p className="mt-5 text-center text-sm text-mute">
          Belum punya akun?{" "}
          <Link
            href="/register"
            className="font-medium text-volt hover:underline"
          >
            Daftar
          </Link>
        </p>
      )}
    </AuthShell>
  );
}
