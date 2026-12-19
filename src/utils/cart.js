export function addItem(items, product) {
  const existing = items.find((item) => item.id === product.id);
  if (existing) {
    return items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
  }
  return [...items, { ...product, quantity: 1 }];
}

export function setItemQuantity(items, id, quantity) {
  if (quantity <= 0) return items.filter((item) => item.id !== id);
  return items.map((item) => item.id === id ? { ...item, quantity } : item);
}

export function removeItem(items, id) {
  return items.filter((item) => item.id !== id);
}

export function getItemCount(items) {
  return items.reduce((count, item) => count + item.quantity, 0);
}

export function getSubtotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}
