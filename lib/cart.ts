import { readStore, useStore, writeStore } from "./storage";

export type CartItem = { id: number; name: string; cat: string; tint: string; price: number; qty: number };

const KEY = "k7_cart";
const EMPTY: CartItem[] = [];

export function addToCart(p: Omit<CartItem, "qty">, qty = 1) {
  const cart = readStore<CartItem[]>(KEY, EMPTY);
  const found = cart.find((i) => i.id === p.id);
  const next = found
    ? cart.map((i) => (i.id === p.id ? { ...i, qty: Math.min(i.qty + qty, 99) } : i))
    : [...cart, { id: p.id, name: p.name, cat: p.cat, tint: p.tint, price: p.price, qty }];
  writeStore(KEY, next);
}

export function setQty(id: number, qty: number) {
  const cart = readStore<CartItem[]>(KEY, EMPTY);
  writeStore(KEY, qty <= 0 ? cart.filter((i) => i.id !== id) : cart.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 99) } : i)));
}

export function removeFromCart(id: number) {
  writeStore(KEY, readStore<CartItem[]>(KEY, EMPTY).filter((i) => i.id !== id));
}

export function clearCart() {
  writeStore(KEY, EMPTY);
}

export function useCart() {
  const { value: items, ready } = useStore<CartItem[]>(KEY, EMPTY);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0);
  return { items, ready, count, subtotal };
}
