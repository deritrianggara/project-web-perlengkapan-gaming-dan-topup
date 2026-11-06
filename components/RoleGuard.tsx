"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, type Role } from "@/lib/auth";

/** Membungkus halaman yang hanya boleh dibuka oleh role tertentu. Jika belum login, diarahkan ke /login. */
export default function RoleGuard({ role, children }: { role: Role; children: React.ReactNode }) {
  const { session, ready } = useSession();
  const router = useRouter();
  const allowed = ready && session?.role === role;

  useEffect(() => {
    if (ready && session?.role !== role) router.replace("/login");
  }, [ready, session, role, router]);

  if (!allowed) return <div className="grid min-h-screen place-items-center text-mute">Memuat...</div>;
  return <>{children}</>;
}
