import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { orderService } from '../../services/api';
import { clearCart } from './cartSlice';
import { toast } from 'react-toastify';

export const fetchOrders = createAsyncThunk('orders/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const res = await orderService.getAll(params);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const fetchMyOrders = createAsyncThunk('orders/fetchMine', async (_, { rejectWithValue }) => {
  try {
    const res = await orderService.getMyOrders();
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const fetchOrder = createAsyncThunk('orders/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const res = await orderService.getOne(id);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const placeOrder = createAsyncThunk('orders/place', async (data, { dispatch, rejectWithValue }) => {
  try {
    const res = await orderService.create(data);
    dispatch(clearCart());
    toast.success('Order placed successfully! 🎉');
    return res.data;
  } catch (err) {
    const msg = err.response?.data?.message || 'Order failed';
    toast.error(msg);
    return rejectWithValue(msg);
  }
});

export const updateOrderStatus = createAsyncThunk('orders/updateStatus', async ({ id, status }, { rejectWithValue }) => {
  try {
    const res = await orderService.updateStatus(id, status);
    toast.success('Order status updated');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    items: [],
    myOrders: [],
    currentOrder: null,
    pagination: { page: 1, pages: 1, total: 0 },
    loading: false,
    placing: false,
    error: null,
  },
  reducers: {
    clearCurrentOrder(state) { state.currentOrder = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => { state.loading = true; })
      .addCase(fetchOrders.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.items = payload.orders;
        state.pagination = { page: payload.page, pages: payload.pages, total: payload.total };
      })
      .addCase(fetchOrders.rejected, (state) => { state.loading = false; });

    builder.addCase(fetchMyOrders.fulfilled, (state, { payload }) => { state.myOrders = payload; });
    builder.addCase(fetchOrder.fulfilled, (state, { payload }) => { state.currentOrder = payload; });

    builder
      .addCase(placeOrder.pending, (state) => { state.placing = true; })
      .addCase(placeOrder.fulfilled, (state, { payload }) => {
        state.placing = false;
        state.myOrders.unshift(payload);
        state.currentOrder = payload;
      })
      .addCase(placeOrder.rejected, (state) => { state.placing = false; });

    builder.addCase(updateOrderStatus.fulfilled, (state, { payload }) => {
      const idx = state.items.findIndex((o) => o._id === payload._id);
      if (idx !== -1) state.items[idx] = payload;
      if (state.currentOrder?._id === payload._id) state.currentOrder = payload;
    });
  },
});

export const { clearCurrentOrder } = ordersSlice.actions;
export default ordersSlice.reducer;

export const selectOrders = (state) => state.orders.items;
export const selectMyOrders = (state) => state.orders.myOrders;
export const selectCurrentOrder = (state) => state.orders.currentOrder;
export const selectOrdersLoading = (state) => state.orders.loading;
export const selectOrderPlacing = (state) => state.orders.placing;
