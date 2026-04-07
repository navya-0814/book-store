import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    cartOpen: false,
    mobileMenuOpen: false,
    confirmDialog: null, // { message, onConfirm, onCancel }
  },
  reducers: {
    openCart(state)  { state.cartOpen = true; },
    closeCart(state) { state.cartOpen = false; },
    toggleCart(state) { state.cartOpen = !state.cartOpen; },
    toggleMobileMenu(state) { state.mobileMenuOpen = !state.mobileMenuOpen; },
    closeMobileMenu(state) { state.mobileMenuOpen = false; },
    showConfirm(state, { payload }) { state.confirmDialog = payload; },
    hideConfirm(state) { state.confirmDialog = null; },
  },
});

export const {
  openCart, closeCart, toggleCart,
  toggleMobileMenu, closeMobileMenu,
  showConfirm, hideConfirm,
} = uiSlice.actions;
export default uiSlice.reducer;
