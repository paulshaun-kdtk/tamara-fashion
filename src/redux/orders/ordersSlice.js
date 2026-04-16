import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchOrders as apiFetchOrders,
  createOrder as apiCreateOrder,
  updateOrder as apiUpdateOrder,
  deleteOrder as apiDeleteOrder,
} from "../appwrite/database";

export const getOrdersThunk = createAsyncThunk(
  "orders/fetch",
  async (_, thunkAPI) => {
    try {
      return await apiFetchOrders();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addOrderThunk = createAsyncThunk(
  "orders/add",
  async (data, thunkAPI) => {
    try {
      return await apiCreateOrder(data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const editOrderThunk = createAsyncThunk(
  "orders/update",
  async ({ documentId, data }, thunkAPI) => {
    try {
      return await apiUpdateOrder(documentId, data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const removeOrderThunk = createAsyncThunk(
  "orders/remove",
  async (documentId, thunkAPI) => {
    try {
      await apiDeleteOrder(documentId);
      return documentId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(getOrdersThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrdersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(getOrdersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // add
      .addCase(addOrderThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // update
      .addCase(editOrderThunk.fulfilled, (state, action) => {
        const idx = state.items.findIndex((o) => o.$id === action.payload.$id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      // remove
      .addCase(removeOrderThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((o) => o.$id !== action.payload);
      });
  },
});

export default ordersSlice.reducer;
