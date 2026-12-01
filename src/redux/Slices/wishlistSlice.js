import { createSlice } from "@reduxjs/toolkit";

// Wishlist is saved in localStorage so it survives a page refresh
const loadWishlist = () => {
    try {
        return JSON.parse(localStorage.getItem("wishlist")) || [];
    } catch {
        return [];
    }
};

const wishListSlice = createSlice({
    name: "wishlist",
    initialState: loadWishlist(),
    reducers: {
        // add to wishlist - products and view component,
        addToWishlist: (state, action) => {
            state.push(action.payload);
        },
        // remove wishlist - products, view and wishlist component
        removeFromWishlist: (state, action) => {
            return state.filter((item) => item.id !== action.payload.id);
        },
    },
});

export const { addToWishlist, removeFromWishlist } = wishListSlice.actions;
export default wishListSlice.reducer;
