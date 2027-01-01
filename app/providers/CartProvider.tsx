"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { CartContextType } from "../models/cart-context.model";
import { CartItem } from "../models/cart-item.model";
import { Product } from "../models/product.model";

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("Wrap it in CartProvider");
  }

  return context;
};

export default function CartProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingProduct = prev.find((item) => item.id === product.id);

      if (existingProduct) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, count: item.count + 1 } : item,
        );
      }

      return [...prev, { ...product, count: 1 }];
    });
  };

  const deleteCartItem = (product: Product) => {
    setCartItems((prev) => {
      const existingProduct = prev.find((item) => item.id === product.id);

      if (!existingProduct) {
        return prev;
      }

      if (existingProduct.count > 1) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, count: item.count - 1 } : item,
        );
      }

      return prev.filter((item) => item.id !== product.id);
    });
  };

  return (
    <CartContext.Provider
      value={{ isOpen, cartItems, setIsOpen, addToCart, deleteCartItem }}
    >
      {children}
    </CartContext.Provider>
  );
}
