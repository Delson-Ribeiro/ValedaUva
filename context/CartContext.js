'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState({ show: false, msg: '' });

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('vduCart') || '[]');
      setCart(saved);
    } catch {
      setCart([]);
    }
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('vduCart', JSON.stringify(newCart));
  };

  const showToast = useCallback((msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: '' }), 3000);
  }, []);

  const addToCart = (product) => {
    if (!product.avail) return;
    const exists = cart.find(i => i.id === product.id);
    const newCart = exists
      ? cart.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      : [...cart, { id: product.id, qty: 1 }];
    saveCart(newCart);
    showToast(`"${product.name}" adicionado! 🛒`);
  };

  const changeQty = (id, delta) => {
    const newCart = cart
      .map(i => i.id === id ? { ...i, qty: i.qty + delta } : i)
      .filter(i => i.qty > 0);
    saveCart(newCart);
  };

  const removeItem = (id) => {
    saveCart(cart.filter(i => i.id !== id));
    showToast('Item removido! 🗑️');
  };

  const clearCart = () => saveCart([]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, changeQty, removeItem, clearCart, cartCount, showToast, toast }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
