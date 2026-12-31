import React, { createContext, useContext, useState } from 'react';
import { CartItem } from '../types/cart';
import { Product } from '../types/product';

type CartContextValue = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  getProductCount: (productId: string) => number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

type CartProviderProps = {
  children: React.ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, count: item.count + 1 }
            : item
        );
      }
      return [...prevItems, { product, count: 1 }];
    });
  };

  const getProductCount = (productId: string) => {
    const found = cartItems.find((item) => item.product.id === productId);
    return found ? found.count : 0;
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, getProductCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}