import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchInventory as apiFetchInventory,
  createInventoryItem as apiCreateItem,
  updateInventoryItem as apiUpdateItem,
  deleteInventoryItem as apiDeleteItem,
} from "../appwrite/database";

export const getInventoryThunk = createAsyncThunk(
  "inventory/fetch",
  async (_, thunkAPI) => {
    try {
      return await apiFetchInventory();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addInventoryThunk = createAsyncThunk(
  "inventory/add",
  async (data, thunkAPI) => {
    try {
      return await apiCreateItem(data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const editInventoryThunk = createAsyncThunk(
  "inventory/update",
  async ({ documentId, data }, thunkAPI) => {
    try {
      return await apiUpdateItem(documentId, data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const removeInventoryThunk = createAsyncThunk(
  "inventory/remove",
  async (documentId, thunkAPI) => {
    try {
      await apiDeleteItem(documentId);
      return documentId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const inventorySlice = createSlice({
  name: "inventory",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(getInventoryThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getInventoryThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(getInventoryThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // add
      .addCase(addInventoryThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // update
      .addCase(editInventoryThunk.fulfilled, (state, action) => {
        const idx = state.items.findIndex((i) => i.$id === action.payload.$id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      // remove
      .addCase(removeInventoryThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.$id !== action.payload);
      });
  },
});

export default inventorySlice.reducer;
