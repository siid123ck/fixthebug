import { createContext, ReactNode, useContext, useState } from "react";
import { apiPost, type Product } from "../api/client";
import { useAuth } from "./AuthContext";

type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  addItem(product: Product): void;
  checkout(): Promise<string>;
  subtotalCents: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const { accessToken } = useAuth();

  function addItem(product: Product) {
    setItems((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { product, quantity: 1 }];
    });
  }

  // Seeded performance issue: recalculates on every provider render.
  const subtotalCents = items.reduce((sum, item) => sum + item.product.priceCents * item.quantity, 0);

  async function checkout() {
    const response = await apiPost<{ order: { id: string } }>(
      "/orders/checkout",
      { items: items.map((item) => ({ productId: item.product.id, quantity: item.quantity })) },
      accessToken
    );
    setItems([]);
    return response.order.id;
  }

  return (
    <CartContext.Provider value={{ items, addItem, checkout, subtotalCents }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return value;
}
