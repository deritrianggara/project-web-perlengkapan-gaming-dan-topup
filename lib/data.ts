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

export const products = [
  { id: 1, name: "Mechanical Keyboard 75% Hot-swap", cat: "Keyboard", price: 749000, tag: "Terlaris", tint: "from-fuchsia-600 to-indigo-800" },
  { id: 2, name: "Mouse Wireless 58g Ultralight", cat: "Mouse", price: 539000, tag: "Baru", tint: "from-cyan-500 to-blue-800" },
  { id: 3, name: "Headset 7.1 Surround USB", cat: "Headset", price: 429000, tag: "", tint: "from-rose-500 to-purple-800" },
  { id: 4, name: "Mousepad XXL Speed 90x40", cat: "Mousepad", price: 149000, tag: "Diskon 20%", tint: "from-emerald-500 to-cyan-800" },
  { id: 5, name: "Gaming Chair Ergonomis", cat: "Kursi", price: 1899000, tag: "", tint: "from-amber-500 to-rose-800" },
  { id: 6, name: "Controller Bluetooth Dual Vibration", cat: "Controller", price: 319000, tag: "", tint: "from-violet-500 to-sky-800" },
];
