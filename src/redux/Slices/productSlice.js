import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../services/api";

// GET all books from JSON Server
export const getAllProducts = createAsyncThunk("product/getAllProducts", async () => {
  const { data } = await axios.get(`${BASE_URL}/books`);
  return data;
});

// POST a new book (Admin page)
export const addProduct = createAsyncThunk("product/addProduct", async (book) => {
  const { data } = await axios.post(`${BASE_URL}/books`, book);
  return data;
});

// DELETE a book (Admin page)
export const deleteProduct = createAsyncThunk("product/deleteProduct", async (id) => {
  await axios.delete(`${BASE_URL}/books/${id}`);
  return id;
});

// Search text + category + sorting are all applied together here
const applyFilters = (state) => {
  const text = state.searchText.toLowerCase();

  let list = state.dummyAllProducts.filter((item) => {
    const matchesText =
      item.title.toLowerCase().includes(text) || item.author.toLowerCase().includes(text);
    const matchesCategory = state.category === "All" || item.category === state.category;
    return matchesText && matchesCategory;
  });

  if (state.sortBy === "low") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "high") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "title") {
    list = [...list].sort((a, b) => a.title.localeCompare(b.title));
  }

  state.allProducts = list;
};

const productSlice = createSlice({
  name: "product",
  initialState: {
    loading: true,
    allProducts: [],
    dummyAllProducts: [],
    error: "",
    searchText: "",
    category: "All",
    sortBy: "default",
  },
  reducers: {
    // define only synchronous actions here
    searchProducts: (state, action) => {
      state.searchText = action.payload;
      applyFilters(state);
    },
    filterByCategory: (state, action) => {
      state.category = action.payload;
      applyFilters(state);
    },
    sortProducts: (state, action) => {
      state.sortBy = action.payload;
      applyFilters(state);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllProducts.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.dummyAllProducts = action.payload;
        state.error = "";
        applyFilters(state);
      })
      .addCase(getAllProducts.rejected, (state) => {
        state.loading = false;
        state.allProducts = [];
        state.dummyAllProducts = [];
        state.error = "Could not load books. Please make sure JSON Server is running on port 3000.";
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.dummyAllProducts.push(action.payload);
        applyFilters(state);
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.dummyAllProducts = state.dummyAllProducts.filter(
          (item) => String(item.id) !== String(action.payload)
        );
        applyFilters(state);
      });
  },
});

export const { searchProducts, filterByCategory, sortProducts } = productSlice.actions;
export default productSlice.reducer;
