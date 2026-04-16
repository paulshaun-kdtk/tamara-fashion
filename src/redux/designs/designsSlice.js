import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchDesigns as apiFetchDesigns,
  createDesign as apiCreateDesign,
  deleteDesign as apiDeleteDesign,
} from "../appwrite/database";

export const getDesignsThunk = createAsyncThunk(
  "designs/fetch",
  async (_, thunkAPI) => {
    try {
      return await apiFetchDesigns();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addDesignThunk = createAsyncThunk(
  "designs/add",
  async (data, thunkAPI) => {
    try {
      return await apiCreateDesign(data);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const removeDesignThunk = createAsyncThunk(
  "designs/remove",
  async (documentId, thunkAPI) => {
    try {
      await apiDeleteDesign(documentId);
      return documentId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const designsSlice = createSlice({
  name: "designs",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(getDesignsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDesignsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(getDesignsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // add
      .addCase(addDesignThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // remove
      .addCase(removeDesignThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((d) => d.$id !== action.payload);
      });
  },
});

export default designsSlice.reducer;
