import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../services/api";

// GET all orders
export const getOrders = createAsyncThunk("order/getOrders", async () => {
  const { data } = await axios.get(`${BASE_URL}/orders`);
  return data;
});

// POST a new order (checkout)
export const placeOrder = createAsyncThunk("order/placeOrder", async (order) => {
  const { data } = await axios.post(`${BASE_URL}/orders`, order);
  return data;
});

const orderSlice = createSlice({
  name: "order",
  initialState: {
    loading: true,
    orders: [],
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getOrders.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(getOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(getOrders.rejected, (state) => {
        state.loading = false;
        state.orders = [];
        state.error = "Could not load your orders. Please make sure JSON Server is running on port 3000.";
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.orders.push(action.payload);
      });
  },
});

export default orderSlice.reducer;
