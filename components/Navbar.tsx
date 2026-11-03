"use client";
import { useState } from "react";

const links = [
  { href: "#topup", label: "Top Up" },
  { href: "#produk", label: "Produk" },
  { href: "#kenapa", label: "Kenapa NOVAGG" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-void/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#" className="font-display text-xl font-bold tracking-wide">
          KELOMPOK7<span className="text-hot">GG</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium text-mute transition-colors hover:text-volt">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 md:flex">
          <a href="/login" className="px-3 py-2 text-sm font-medium text-ink hover:text-volt">Masuk</a>
          <a href="/register" className="chamfer-sm bg-hot px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110">Daftar</a>
        </div>
        <button aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden">
          <span className="h-0.5 w-6 bg-ink" /><span className="h-0.5 w-6 bg-ink" /><span className="h-0.5 w-6 bg-ink" />
        </button>
      </nav>
      {open && (
        <div className="border-t border-line/60 bg-void px-5 pb-5 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-mute">{l.label}</a>
          ))}
          <a href="/login" className="mt-2 block chamfer-sm bg-hot py-3 text-center font-semibold">Masuk / Daftar</a>
        </div>
      )}
    </header>
  );
}
