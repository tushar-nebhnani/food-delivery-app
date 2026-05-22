import React, { createContext, useContext, useState, useMemo } from 'react';
import { MenuItem } from '../types/types';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  description: string;
  quantity: number;
  restaurantId: string;
  restaurantName: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  taxes: number;
  deliveryFee: number;
  total: number;
  date: string;
  restaurantName: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: MenuItem, restaurantId: string, restaurantName: string) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  placeOrder: () => Order | null;
  orders: Order[];
  cartCount: number;
  cartSubtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const [orders, setOrders] = useState<Order[]>([
    // Prefill some mock order history for the ProfileScreen to look rich and realistic!
    {
      id: 'ORD-9821',
      restaurantName: 'Burger Palace',
      date: 'May 20, 2026',
      subtotal: 18.98,
      taxes: 3.42,
      deliveryFee: 2.99,
      total: 25.39,
      items: [
        { id: 'b1', name: 'Classic Burger', price: 8.99, description: 'Beef patty', quantity: 1, restaurantId: '1', restaurantName: 'Burger Palace' },
        { id: 'b2', name: 'Cheese Burger', price: 9.99, description: 'Double cheese', quantity: 1, restaurantId: '1', restaurantName: 'Burger Palace' },
      ]
    },
    {
      id: 'ORD-4421',
      restaurantName: 'Pizza Heaven',
      date: 'May 18, 2026',
      subtotal: 25.98,
      taxes: 4.68,
      deliveryFee: 1.99,
      total: 32.65,
      items: [
        { id: 'p1', name: 'Margherita', price: 11.99, description: 'Tomato sauce', quantity: 1, restaurantId: '2', restaurantName: 'Pizza Heaven' },
        { id: 'p2', name: 'Pepperoni', price: 13.99, description: 'Pepperoni', quantity: 1, restaurantId: '2', restaurantName: 'Pizza Heaven' },
      ]
    }
  ]);

  const cartItems = useMemo(() => Object.values(cart), [cart]);

  const cartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  const cartSubtotal = useMemo(() => {
    return parseFloat(cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0).toFixed(2));
  }, [cartItems]);

  const addToCart = (item: MenuItem, restaurantId: string, restaurantName: string) => {
    setCart((prev) => {
      const existing = prev[item.id];
      if (existing) {
        return {
          ...prev,
          [item.id]: { ...existing, quantity: existing.quantity + 1 },
        };
      }
      return {
        ...prev,
        [item.id]: {
          ...item,
          quantity: 1,
          restaurantId,
          restaurantName,
        },
      };
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const existing = prev[itemId];
      if (!existing) return prev;
      
      const updated = { ...prev };
      if (existing.quantity > 1) {
        updated[itemId] = { ...existing, quantity: existing.quantity - 1 };
      } else {
        delete updated[itemId];
      }
      return updated;
    });
  };

  const clearCart = () => {
    setCart({});
  };

  const placeOrder = (): Order | null => {
    if (cartItems.length === 0) return null;

    const subtotal = cartSubtotal;
    const taxes = parseFloat((subtotal * 0.18).toFixed(2)); // 18% tax
    // Use the delivery fee from the first restaurant item in cart, default to $2.00
    const deliveryFee = 2.00; 
    const total = parseFloat((subtotal + taxes + deliveryFee).toFixed(2));
    const restaurantName = cartItems[0].restaurantName;

    const newOrder: Order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cartItems],
      subtotal,
      taxes,
      deliveryFee,
      total,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      restaurantName,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        placeOrder,
        orders,
        cartCount,
        cartSubtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
