import { readStore, useStore, writeStore } from "./storage";

export type PaymentMethod = "qris" | "cash" | "ewallet";
export type OrderStatus = "pending" | "paid" | "failed";
export type OrderItem = { kind: "product" | "topup"; name: string; detail?: string; qty: number; price: number };

export type Order = {
  invoice: string;
  userEmail: string;
  userName: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  method: PaymentMethod;
  status: OrderStatus;
  createdAt: string; // ISO
  paidAt?: string; // ISO
  recipient?: string;
  phone?: string;
  address?: string;
};

export const methods: { id: PaymentMethod; label: string; note: string }[] = [
  { id: "qris", label: "QRIS", note: "Scan, dummy" },
  { id: "cash", label: "Tunai", note: "Bayar di kasir" },
  { id: "ewallet", label: "E-Wallet", note: "Saldo dummy" },
];

export const methodLabel = (m: PaymentMethod) => methods.find((x) => x.id === m)?.label ?? m;
export const statusLabel: Record<OrderStatus, string> = { pending: "Menunggu pembayaran", paid: "Lunas", failed: "Gagal" };

export const SHIPPING_FLAT = 15000; // ongkir dummy, hanya untuk pesanan yang berisi barang fisik

const KEY = "k7_orders";
const EMPTY: Order[] = [];

function newInvoice(existing: Order[]) {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  let inv = "";
  do inv = `INV-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
  while (existing.some((o) => o.invoice === inv));
  return inv;
}

type CreateInput = {
  user: { name: string; email: string };
  items: OrderItem[];
  method: PaymentMethod;
  recipient?: string;
  phone?: string;
  address?: string;
};

export function createOrder(input: CreateInput): Order {
  const all = readStore<Order[]>(KEY, EMPTY);
  const subtotal = input.items.reduce((n, i) => n + i.qty * i.price, 0);
  const shipping = input.items.some((i) => i.kind === "product") ? SHIPPING_FLAT : 0;
  const order: Order = {
    invoice: newInvoice(all),
    userEmail: input.user.email,
    userName: input.user.name,
    items: input.items,
    subtotal,
    shipping,
    total: subtotal + shipping,
    method: input.method,
    status: "pending",
    createdAt: new Date().toISOString(),
    recipient: input.recipient,
    phone: input.phone,
    address: input.address,
  };
  writeStore(KEY, [order, ...all]);
  return order;
}

export function updateOrder(invoice: string, patch: Partial<Order>) {
  writeStore(KEY, readStore<Order[]>(KEY, EMPTY).map((o) => (o.invoice === invoice ? { ...o, ...patch } : o)));
}

/** Semua pesanan. Halaman pembeli menyaring sendiri berdasarkan email; halaman admin nanti memakai semuanya. */
export function useOrders() {
  const { value: orders, ready } = useStore<Order[]>(KEY, EMPTY);
  return { orders, ready };
}
