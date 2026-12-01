import { createSlice } from "@reduxjs/toolkit";

// Cart is saved in localStorage so it survives a page refresh
const loadCart = () => {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
        return [];
    }
};

const cartSlice = createSlice({
    name: 'cart',
    initialState: loadCart(),
    reducers: {
        // add to cart - products, view and wishlist
        addCart: (state, action) => {
            const existingItem = state.find(item => item.id === action.payload.id)
            if (existingItem) {
                existingItem.quantity += 1
                existingItem.totalPrice = existingItem.quantity * existingItem.price
            }
            else {
                state.push({ ...action.payload, quantity: 1, totalPrice: action.payload.price })
            }
        },
        // remove cart item - payload product id
        removeCartItem: (state, action) => {
            return state.filter(item => item.id !== action.payload)
        },
        // payload product id
        incrementCart: (state, action) => {
            const existingProduct = state.find(item => item.id === action.payload)
            if (existingProduct) {
                existingProduct.quantity += 1
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price
            }
        },
        // payload product id (never goes below 1, use removeCartItem to delete)
        decrementCart: (state, action) => {
            const existingProduct = state.find(item => item.id === action.payload)
            if (existingProduct && existingProduct.quantity > 1) {
                existingProduct.quantity -= 1
                existingProduct.totalPrice = existingProduct.quantity * existingProduct.price
            }
        },
        emptyCart: () => {
            return []
        }
    }
})

export const { addCart, removeCartItem, incrementCart, decrementCart, emptyCart } = cartSlice.actions
export default cartSlice.reducer
