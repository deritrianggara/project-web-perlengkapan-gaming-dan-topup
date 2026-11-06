export const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export const games = [
  { id: "ml", name: "Mobile Legends", currency: "Diamond", idHint: "User ID (Zone ID)", tint: "from-sky-500 to-indigo-700",
    packs: [{ label: "86 Diamond", price: 22000 }, { label: "172 Diamond", price: 44000 }, { label: "344 Diamond", price: 86000 }, { label: "706 Diamond", price: 172000 }] },
  { id: "ff", name: "Free Fire", currency: "Diamond", idHint: "Player ID", tint: "from-orange-500 to-red-700",
    packs: [{ label: "70 Diamond", price: 10000 }, { label: "140 Diamond", price: 20000 }, { label: "355 Diamond", price: 50000 }, { label: "720 Diamond", price: 100000 }] },
  { id: "val", name: "Valorant", currency: "VP", idHint: "Riot ID (Nama#Tag)", tint: "from-rose-500 to-fuchsia-800",
    packs: [{ label: "475 VP", price: 55000 }, { label: "1000 VP", price: 115000 }, { label: "2050 VP", price: 230000 }, { label: "3650 VP", price: 400000 }] },
  { id: "gi", name: "Genshin Impact", currency: "Genesis Crystal", idHint: "UID", tint: "from-amber-400 to-teal-700",
    packs: [{ label: "60 Crystal", price: 16000 }, { label: "330 Crystal", price: 79000 }, { label: "1090 Crystal", price: 249000 }, { label: "2240 Crystal", price: 479000 }] },
];

/** Kategori produk. `slug` dipakai di URL: /pembeli/produk?kategori=headset */
export const categories = [
  { slug: "headset", label: "Headset" },
  { slug: "mouse", label: "Mouse" },
  { slug: "keyboard", label: "Keyboard" },
  { slug: "mousepad", label: "Mousepad" },
  { slug: "kursi", label: "Kursi" },
  { slug: "controller", label: "Controller" },
];

export type Product = {
  id: number;
  slug: string; // slug kategori
  cat: string; // label kategori
  name: string;
  price: number;
  tag: string;
  tint: string;
  desc: string;
};

export const products: Product[] = [
  { id: 1, slug: "keyboard", cat: "Keyboard", name: "Mechanical Keyboard 75% Hot-swap", price: 749000, tag: "Terlaris", tint: "from-fuchsia-600 to-indigo-800", desc: "Switch bisa diganti tanpa solder, RGB per-key." },
  { id: 2, slug: "mouse", cat: "Mouse", name: "Mouse Wireless 58g Ultralight", price: 539000, tag: "Baru", tint: "from-cyan-500 to-blue-800", desc: "Sensor 26K DPI, baterai hingga 70 jam." },
  { id: 3, slug: "headset", cat: "Headset", name: "Headset 7.1 Surround USB", price: 429000, tag: "", tint: "from-rose-500 to-purple-800", desc: "Suara surround 7.1 dengan mic noise-cancelling." },
  { id: 4, slug: "mousepad", cat: "Mousepad", name: "Mousepad XXL Speed 90x40", price: 149000, tag: "Diskon 20%", tint: "from-emerald-500 to-cyan-800", desc: "Permukaan speed, tepi jahit anti-lepas." },
  { id: 5, slug: "kursi", cat: "Kursi", name: "Gaming Chair Ergonomis", price: 1899000, tag: "", tint: "from-amber-500 to-rose-800", desc: "Sandaran 155 derajat, bantal leher dan pinggang." },
  { id: 6, slug: "controller", cat: "Controller", name: "Controller Bluetooth Dual Vibration", price: 319000, tag: "", tint: "from-violet-500 to-sky-800", desc: "Kompatibel PC, Android, dan iOS." },
  { id: 7, slug: "keyboard", cat: "Keyboard", name: "Keyboard TKL Red Switch RGB", price: 499000, tag: "", tint: "from-pink-500 to-violet-800", desc: "Layout tenkeyless, switch linear yang senyap." },
  { id: 8, slug: "keyboard", cat: "Keyboard", name: "Keyboard 60% Wireless 3-Mode", price: 659000, tag: "Baru", tint: "from-indigo-500 to-fuchsia-800", desc: "Bluetooth, 2.4GHz, dan kabel dalam satu keyboard." },
  { id: 9, slug: "mouse", cat: "Mouse", name: "Mouse RGB 12000 DPI Kabel", price: 189000, tag: "", tint: "from-sky-500 to-cyan-800", desc: "Ringan, kabel paracord fleksibel." },
  { id: 10, slug: "mouse", cat: "Mouse", name: "Mouse Ergonomis MMO 12 Tombol", price: 275000, tag: "", tint: "from-blue-500 to-purple-800", desc: "Tombol samping 12 untuk macro dan skill." },
  { id: 11, slug: "headset", cat: "Headset", name: "Headset Wireless Low Latency 2.4GHz", price: 649000, tag: "Terlaris", tint: "from-red-500 to-fuchsia-800", desc: "Nyaris tanpa delay, baterai 40 jam." },
  { id: 12, slug: "headset", cat: "Headset", name: "Headset Gaming Over-ear 3.5mm", price: 199000, tag: "", tint: "from-orange-500 to-rose-800", desc: "Bantalan empuk, kompatibel semua perangkat." },
  { id: 13, slug: "mousepad", cat: "Mousepad", name: "Mousepad RGB 80x30", price: 229000, tag: "", tint: "from-teal-500 to-indigo-800", desc: "Lampu RGB 10 mode, permukaan halus." },
  { id: 14, slug: "controller", cat: "Controller", name: "Gamepad Mobile Clip-on", price: 249000, tag: "Baru", tint: "from-lime-500 to-emerald-800", desc: "Jepit di HP, main tanpa menutup layar." },
];
