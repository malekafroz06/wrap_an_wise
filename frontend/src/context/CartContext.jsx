import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "waw_cart";

function loadCart() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function lineKey(item) {
  return [item.productId, item.color || "", item.customName || "", item.customMessage || ""].join("|");
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems((prev) => {
      const key = lineKey(item);
      const existing = prev.find((line) => lineKey(line) === key);
      if (existing) {
        return prev.map((line) =>
          lineKey(line) === key ? { ...line, quantity: line.quantity + (item.quantity || 1) } : line
        );
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }];
    });
  };

  const updateQuantity = (key, quantity) => {
    setItems((prev) =>
      prev
        .map((line) => (lineKey(line) === key ? { ...line, quantity: Math.max(1, quantity) } : line))
        .filter((line) => line.quantity > 0)
    );
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((line) => lineKey(line) !== key));
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const count = items.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, updateQuantity, removeItem, clearCart, subtotal, count, lineKey }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
