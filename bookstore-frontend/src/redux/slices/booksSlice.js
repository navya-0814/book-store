import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { bookService } from '../../services/api';
import { toast } from 'react-toastify';

export const fetchBooks = createAsyncThunk('books/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const res = await bookService.getAll(params);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load books');
  }
});

export const fetchBook = createAsyncThunk('books/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const res = await bookService.getOne(id);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Book not found');
  }
});

export const fetchFeatured = createAsyncThunk('books/featured', async (_, { rejectWithValue }) => {
  try {
    const res = await bookService.getFeatured();
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const createBook = createAsyncThunk('books/create', async (data, { rejectWithValue }) => {
  try {
    const res = await bookService.create(data);
    toast.success('Book added successfully!');
    return res.data;
  } catch (err) {
    const msg = err.response?.data?.message || 'Failed to create book';
    toast.error(msg);
    return rejectWithValue(msg);
  }
});

export const updateBook = createAsyncThunk('books/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await bookService.update(id, data);
    toast.success('Book updated!');
    return res.data;
  } catch (err) {
    const msg = err.response?.data?.message || 'Failed to update book';
    toast.error(msg);
    return rejectWithValue(msg);
  }
});

export const deleteBook = createAsyncThunk('books/delete', async (id, { rejectWithValue }) => {
  try {
    await bookService.delete(id);
    toast.success('Book deleted');
    return id;
  } catch (err) {
    const msg = err.response?.data?.message || 'Failed to delete book';
    toast.error(msg);
    return rejectWithValue(msg);
  }
});

const booksSlice = createSlice({
  name: 'books',
  initialState: {
    items: [],
    featured: [],
    currentBook: null,
    pagination: { page: 1, pages: 1, total: 0 },
    loading: false,
    detailLoading: false,
    error: null,
    filters: { search: '', genre: '', author: '', minPrice: '', maxPrice: '', sort: 'createdAt_desc' },
  },
  reducers: {
    setFilters(state, { payload }) {
      state.filters = { ...state.filters, ...payload };
    },
    clearFilters(state) {
      state.filters = { search: '', genre: '', author: '', minPrice: '', maxPrice: '', sort: 'createdAt_desc' };
    },
    clearCurrentBook(state) {
      state.currentBook = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchBooks.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.items = payload.books;
        state.pagination = { page: payload.page, pages: payload.pages, total: payload.total };
      })
      .addCase(fetchBooks.rejected, (state, { payload }) => { state.loading = false; state.error = payload; });

    builder
      .addCase(fetchBook.pending, (state) => { state.detailLoading = true; })
      .addCase(fetchBook.fulfilled, (state, { payload }) => { state.detailLoading = false; state.currentBook = payload; })
      .addCase(fetchBook.rejected, (state) => { state.detailLoading = false; });

    builder.addCase(fetchFeatured.fulfilled, (state, { payload }) => { state.featured = payload; });

    builder
      .addCase(createBook.fulfilled, (state, { payload }) => { state.items.unshift(payload); })
      .addCase(updateBook.fulfilled, (state, { payload }) => {
        const idx = state.items.findIndex((b) => b._id === payload._id);
        if (idx !== -1) state.items[idx] = payload;
        if (state.currentBook?._id === payload._id) state.currentBook = payload;
      })
      .addCase(deleteBook.fulfilled, (state, { payload: id }) => {
        state.items = state.items.filter((b) => b._id !== id);
      });
  },
});

export const { setFilters, clearFilters, clearCurrentBook } = booksSlice.actions;
export default booksSlice.reducer;

export const selectBooks = (state) => state.books.items;
export const selectCurrentBook = (state) => state.books.currentBook;
export const selectFeatured = (state) => state.books.featured;
export const selectBooksPagination = (state) => state.books.pagination;
export const selectBooksLoading = (state) => state.books.loading;
export const selectBooksFilters = (state) => state.books.filters;
