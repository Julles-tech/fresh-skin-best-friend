"use client";

import { useSyncExternalStore } from "react";

export type CartAddOn = {
  id: string;
  name: string;
  price: number;
  duration: string;
};

export type CartItem = {
  cartId: string;
  serviceId: string;
  name: string;
  category: string;
  duration: string;
  price: number;
  addOns: CartAddOn[];
};

const STORAGE_KEY = "fsbf-cart-v1";

// A tiny external store (not React Context) so any component can read/write
// the cart without a provider — persisted to localStorage, kept in sync
// across tabs via the `storage` event, and within a tab via a manual
// listener list (localStorage's `storage` event never fires in the tab
// that made the write).
const EMPTY_CART: CartItem[] = [];

let cartItems: CartItem[] = EMPTY_CART;
let hydrated = false;
let listeners: Array<() => void> = [];

function loadFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  } catch {
    // storage unavailable (private browsing, quota) — cart still works in-memory
  }
}

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.push(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cartItems = loadFromStorage();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  if (!hydrated) {
    cartItems = loadFromStorage();
    hydrated = true;
  }
  return cartItems;
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function addItem(item: Omit<CartItem, "cartId">) {
  const cartId = `${item.serviceId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  cartItems = [...cartItems, { ...item, cartId }];
  persist();
  emitChange();
}

function removeItem(cartId: string) {
  cartItems = cartItems.filter((i) => i.cartId !== cartId);
  persist();
  emitChange();
}

function clearCart() {
  cartItems = [];
  persist();
  emitChange();
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price + item.addOns.reduce((addSum, a) => addSum + a.price, 0),
    0
  );

  return { items, addItem, removeItem, clearCart, subtotal, count: items.length };
}
