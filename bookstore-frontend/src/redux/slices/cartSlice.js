import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch { return []; }
};

const saveCart = (items) => {
  localStorage.setItem('cart', JSON.stringify(items));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadCart(),
  },
  reducers: {
    addToCart(state, { payload: book }) {
      const existing = state.items.find((i) => i._id === book._id);
      if (existing) {
        if (existing.quantity < book.stock) {
          existing.quantity += 1;
          toast.success('Added another copy to cart');
        } else {
          toast.warn('No more stock available');
        }
      } else {
        state.items.push({ ...book, quantity: 1 });
        toast.success(`"${book.title}" added to cart`);
      }
      saveCart(state.items);
    },

    removeFromCart(state, { payload: id }) {
      state.items = state.items.filter((i) => i._id !== id);
      saveCart(state.items);
    },

    updateQuantity(state, { payload: { id, quantity } }) {
      const item = state.items.find((i) => i._id === id);
      if (item) {
        item.quantity = Math.max(1, Math.min(quantity, item.stock));
        saveCart(state.items);
      }
    },

    clearCart(state) {
      state.items = [];
      localStorage.removeItem('cart');
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
