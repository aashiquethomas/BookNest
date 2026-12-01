import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../services/api";

// GET all reviews
export const getReviews = createAsyncThunk("review/getReviews", async () => {
  const { data } = await axios.get(`${BASE_URL}/reviews`);
  return data;
});

// POST a new review
export const addReview = createAsyncThunk("review/addReview", async (review) => {
  const { data } = await axios.post(`${BASE_URL}/reviews`, review);
  return data;
});

const reviewSlice = createSlice({
  name: "review",
  initialState: {
    allReviews: [],
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getReviews.fulfilled, (state, action) => {
        state.allReviews = action.payload;
        state.error = "";
      })
      .addCase(getReviews.rejected, (state) => {
        state.error = "Could not load reviews";
      })
      .addCase(addReview.fulfilled, (state, action) => {
        state.allReviews.push(action.payload);
      });
  },
});

export default reviewSlice.reducer;
