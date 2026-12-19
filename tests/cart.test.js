import { describe, expect, it } from 'vitest';
import { addItem, getItemCount, getSubtotal, removeItem, setItemQuantity } from '../src/utils/cart.js';

const mug = { id: 1, title: 'Everyday mug', price: 12.5, category: 'home', image: '/mug.jpg' };
const bag = { id: 2, title: 'Canvas bag', price: 24, category: 'accessories', image: '/bag.jpg' };

describe('cart operations', () => {
  it('adds a product and increments its quantity on repeated adds', () => {
    expect(addItem([], mug)).toEqual([{ ...mug, quantity: 1 }]);
    expect(addItem(addItem([], mug), mug)).toEqual([{ ...mug, quantity: 2 }]);
  });

  it('updates quantity and removes an item when quantity reaches zero', () => {
    const items = [{ ...mug, quantity: 1 }, { ...bag, quantity: 3 }];
    expect(setItemQuantity(items, 2, 4)[1].quantity).toBe(4);
    expect(setItemQuantity(items, 1, 0)).toEqual([{ ...bag, quantity: 3 }]);
  });

  it('removes selected products without changing other items', () => {
    expect(removeItem([{ ...mug, quantity: 1 }, { ...bag, quantity: 1 }], 1)).toEqual([{ ...bag, quantity: 1 }]);
  });

  it('calculates total quantity and grand total correctly', () => {
    const items = [{ ...mug, quantity: 2 }, { ...bag, quantity: 1 }];
    expect(getItemCount(items)).toBe(3);
    expect(getSubtotal(items)).toBe(49);
  });
});
