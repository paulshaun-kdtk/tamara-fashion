import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authSlice from "./auth/authSlice";
import designsSlice from "./designs/designsSlice";
import ordersSlice from "./orders/ordersSlice";
import inventorySlice from "./inventory/inventorySlice";

const rootReducer = combineReducers({
  auth: authSlice,
  designs: designsSlice,
  orders: ordersSlice,
  inventory: inventorySlice,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
