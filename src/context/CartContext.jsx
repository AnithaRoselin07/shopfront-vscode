import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { addItem, getItemCount, getSubtotal, removeItem, setItemQuantity } from '../utils/cart.js';

const STORAGE_KEY = 'shopfront-cart-v1';
const CartContext = createContext(null);

function readStoredCart() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && Number.isFinite(item.id) && Number.isFinite(item.price) && Number.isInteger(item.quantity) && item.quantity > 0);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // The cart remains usable in memory when browser storage is unavailable.
    }
  }, [items]);

  const value = useMemo(() => ({
    items,
    itemCount: getItemCount(items),
    subtotal: getSubtotal(items),
    addToCart: (product) => setItems((current) => addItem(current, product)),
    setQuantity: (id, quantity) => setItems((current) => setItemQuantity(current, id, quantity)),
    removeFromCart: (id) => setItems((current) => removeItem(current, id)),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
