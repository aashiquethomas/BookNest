import { configureStore } from '@reduxjs/toolkit';
import productReducer from './Slices/productSlice';
import WishlistReducer from './Slices/wishlistSlice';
import cartSlice from './Slices/cartSlice';
import reviewReducer from './Slices/reviewSlice';
import orderReducer from './Slices/orderSlice';


const cartStore = configureStore({
  reducer: {
    productReducer,
    WishlistReducer,
    cartReducer: cartSlice,
    reviewReducer,
    orderReducer
  },
});

// Save cart and wishlist in localStorage every time the store changes
cartStore.subscribe(() => {
  const { cartReducer, WishlistReducer: wishlist } = cartStore.getState();
  try {
    localStorage.setItem("cart", JSON.stringify(cartReducer));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  } catch (error) {
    console.log(error);
  }
});

export default cartStore;
