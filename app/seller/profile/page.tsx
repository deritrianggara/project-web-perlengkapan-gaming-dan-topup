
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, logout } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/storage";

type StoreProfile = {
  name: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  logo: string;
};

const emptyProfile: StoreProfile = {
  name: "",
  description: "",
  address: "",
  phone: "",
  email: "",
  logo: "",
};

const PROFILE_KEY = "k7_seller_profiles";

export default function SellerProfilePage() {
  const router = useRouter();
  const { session, ready } = useSession();

  const [profile, setProfile] = useState<StoreProfile>(emptyProfile);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!ready) return;

    if (!session || session.role !== "seller") {
      router.replace("/login");
      return;
    }

    const profiles = readStore<Record<string, StoreProfile>>(
      PROFILE_KEY,
      {}
    );

    setProfile(
      profiles[session.email] ?? {
        ...emptyProfile,
        name: session.name,
        email: session.email,
      }
    );

    setLoaded(true);
  }, [ready, session, router]);

  const handleChange = (
    field: keyof StoreProfile,
    value: string
  ) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSaved(false);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!session) return;

    const profiles = readStore<Record<string, StoreProfile>>(
      PROFILE_KEY,
      {}
    );

    writeStore(PROFILE_KEY, {
      ...profiles,
      [session.email]: profile,
    });

    setSaved(true);
  };

  const handleReset = () => {
    if (!session) return;

    const profiles = readStore<Record<string, StoreProfile>>(
      PROFILE_KEY,
      {}
    );

    setProfile({
      ...emptyProfile,
      name: session.name,
      email: session.email,
    });

    const updatedProfiles = { ...profiles };
    delete updatedProfiles[session.email];

    writeStore(PROFILE_KEY, updatedProfiles);
    setSaved(false);
  };

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  if (!ready || !loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void text-ink">
        Memuat profil toko...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void text-ink">

      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 hidden h-full w-64 flex-col border-r border-line bg-panel p-6 md:flex">
        <h1 className="font-display text-2xl font-bold">
          KELOMPOK7<span className="text-hot">GG</span>
        </h1>

        <p className="mt-2 text-xs text-mute">
          SELLER MANAGEMENT
        </p>

        <div className="mt-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-mute">
            Menu Utama
          </p>

          <nav className="space-y-2">
            <Link
              href="/seller"
              className="block rounded-lg px-4 py-3 text-mute transition hover:bg-line hover:text-ink"
            >
              ▦ Dashboard
            </Link>

            <Link
              href="/seller/products"
              className="block rounded-lg px-4 py-3 text-mute transition hover:bg-line hover:text-ink"
            >
              ▣ Produk Saya
            </Link>

            <Link
              href="/seller/orders"
              className="block rounded-lg px-4 py-3 text-mute transition hover:bg-line hover:text-ink"
            >
              ◷ Pesanan
            </Link>

            <Link
              href="/seller/profile"
              className="block rounded-lg border border-hot/30 bg-hot/10 px-4 py-3 font-semibold text-hot"
            >
              ◉ Profil Toko
            </Link>
          </nav>
        </div>

        <div className="mt-auto">
          <div className="mb-5 rounded-lg border border-line bg-void p-4">
            <p className="text-sm font-semibold">Seller Panel</p>
            <p className="mt-1 text-xs text-mute">
              Kelola toko dan penjualanmu.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full rounded-lg border border-red-500/30 px-4 py-3 text-left font-semibold text-red-400 hover:bg-red-500/10"
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* MOBILE NAVBAR */}
      <div className="border-b border-line bg-panel p-4 md:hidden">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-xl font-bold">
            KELOMPOK7<span className="text-hot">GG</span>
          </h1>

          <button
            onClick={handleLogout}
            className="text-sm font-semibold text-red-400"
          >
            Logout
          </button>
        </div>

        <nav className="mt-4 flex gap-4 overflow-x-auto text-sm">
          <Link href="/seller" className="whitespace-nowrap text-mute">
            Dashboard
          </Link>
          <Link href="/seller/products" className="whitespace-nowrap text-mute">
            Produk Saya
          </Link>
          <Link href="/seller/orders" className="whitespace-nowrap text-mute">
            Pesanan
          </Link>
          <Link href="/seller/profile" className="whitespace-nowrap text-hot">
            Profil Toko
          </Link>
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <main className="p-5 md:ml-64 md:p-8 lg:p-10">

        {/* HEADER */}
        <header>
          <p className="text-sm font-medium text-hot">
            SELLER MANAGEMENT
          </p>

          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Profil Toko
          </h2>

          <p className="mt-2 text-sm text-mute">
            Atur informasi dan identitas toko kamu.
          </p>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">

          {/* FORM PROFIL */}
          <section className="rounded-xl border border-line bg-panel p-6 lg:col-span-2">
            <h3 className="font-display text-xl font-bold">
              Informasi Toko
            </h3>

            <p className="mt-1 text-sm text-mute">
              Lengkapi informasi toko agar mudah dikenal pembeli.
            </p>

            <form onSubmit={handleSave} className="mt-6 space-y-5">

              <div>
                <label className="text-sm font-semibold">
                  Nama Toko
                </label>
                <input
                  required
                  value={profile.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Masukkan nama toko"
                  className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 text-ink outline-none focus:border-hot"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Deskripsi Toko
                </label>
                <textarea
                  rows={4}
                  value={profile.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Ceritakan tentang toko kamu..."
                  className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 text-ink outline-none focus:border-hot"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Alamat Toko
                </label>
                <textarea
                  rows={3}
                  value={profile.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  placeholder="Masukkan alamat toko"
                  className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 text-ink outline-none focus:border-hot"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold">
                    Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 text-ink outline-none focus:border-hot"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold">
                    Email Toko
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="email@toko.com"
                    className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 text-ink outline-none focus:border-hot"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold">
                  URL Logo Toko
                </label>
                <input
                  type="url"
                  value={profile.logo}
                  onChange={(e) => handleChange("logo", e.target.value)}
                  placeholder="https://contoh.com/logo.png"
                  className="mt-2 w-full rounded-lg border border-line bg-void px-4 py-3 text-ink outline-none focus:border-hot"
                />
              </div>

              {saved && (
                <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400">
                  ✓ Profil toko berhasil disimpan.
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-3">
                <button
                  type="submit"
                  className="rounded-lg bg-hot px-6 py-3 font-semibold text-white transition hover:opacity-90"
                >
                  Simpan Perubahan
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-line px-6 py-3 font-semibold text-mute transition hover:bg-line"
                >
                  Reset
                </button>
              </div>
            </form>
          </section>

          {/* PREVIEW TOKO */}
          <section className="h-fit rounded-xl border border-line bg-panel p-6">
            <h3 className="font-display text-xl font-bold">
              Preview Toko
            </h3>

            <div className="mt-6 flex flex-col items-center text-center">

              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-line bg-void text-3xl font-bold text-hot">
                {profile.logo ? (
                  <img
                    src={profile.logo}
                    alt="Logo toko"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  profile.name?.charAt(0).toUpperCase() || "T"
                )}
              </div>

              <h4 className="mt-4 font-display text-xl font-bold">
                {profile.name || "Nama Toko"}
              </h4>

              <p className="mt-2 text-sm text-mute">
                {profile.description || "Deskripsi toko akan muncul di sini."}
              </p>
            </div>

            <div className="mt-6 space-y-4 border-t border-line pt-5 text-sm">
              <div>
                <p className="text-xs text-mute">Alamat</p>
                <p className="mt-1">{profile.address || "-"}</p>
              </div>

              <div>
                <p className="text-xs text-mute">Telepon</p>
                <p className="mt-1">{profile.phone || "-"}</p>
              </div>

              <div>
                <p className="text-xs text-mute">Email</p>
                <p className="mt-1 break-all">{profile.email || "-"}</p>
              </div>
            </div>
          </section>

        </div>

        <footer className="mt-12 border-t border-line pt-6 text-center text-xs text-mute">
          © 2026 KELOMPOK7GG. Seller Management Panel.
        </footer>

      </main>
    </div>
  );
}
