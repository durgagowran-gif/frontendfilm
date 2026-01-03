import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, CartItem, UserRole } from '../types/index';

interface AppContextType {
  user: User | null;
  role: UserRole | null;
  cart: CartItem[];
  setUser: (user: User | null) => void;
  setRole: (role: UserRole | null) => void;
  addToCart: (film: any, quantity: number, rentalDate: Date, returnDate: Date) => void;
  removeFromCart: (filmId: number) => void;
  updateCartQuantity: (filmId: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedRole = localStorage.getItem('role');
    const savedCart = localStorage.getItem('cart');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedRole) setRole(savedRole as UserRole);
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Save user to localStorage
  const handleSetUser = (newUser: User | null) => {
    setUser(newUser);
    if (newUser) {
      localStorage.setItem('user', JSON.stringify(newUser));
    } else {
      localStorage.removeItem('user');
    }
  };

  // Save role to localStorage
  const handleSetRole = (newRole: UserRole | null) => {
    setRole(newRole);
    if (newRole) {
      localStorage.setItem('role', newRole);
    } else {
      localStorage.removeItem('role');
    }
  };

  // Save cart to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const addToCart = (film: any, quantity: number, rentalDate: Date, returnDate: Date) => {
    const newCart = [...cart];
    const existingItem = newCart.find(item => item.film.filmId === film.filmId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      newCart.push({ film, quantity, rentalDate, returnDate });
    }

    saveCart(newCart);
  };

  const removeFromCart = (filmId: number) => {
    saveCart(cart.filter(item => item.film.filmId !== filmId));
  };

  const updateCartQuantity = (filmId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(filmId);
    } else {
      const newCart = [...cart];
      const item = newCart.find(i => i.film.filmId === filmId);
      if (item) {
        item.quantity = quantity;
        saveCart(newCart);
      }
    }
  };

  const clearCart = () => {
    saveCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const days = Math.ceil(
        (item.returnDate.getTime() - item.rentalDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      return total + item.film.rentalRate * days * item.quantity;
    }, 0);
  };

  const logout = () => {
    setUser(null);
    setRole(null);
    clearCart();
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    localStorage.removeItem('cart');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        role,
        cart,
        setUser: handleSetUser,
        setRole: handleSetRole,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        getCartTotal,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
