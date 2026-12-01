# BookNest - Online Bookstore

A React project that uses **JSON Server** as the backend. It follows the same structure as the `redux-cart` classroom project (Vite, React Router, Redux Toolkit slices, React Bootstrap, Font Awesome, SweetAlert2) and adds extra features.

## How to run

You need two terminals.

```bash
npm install

# Terminal 1 - backend (JSON Server on http://localhost:3000)
npm run server

# Terminal 2 - frontend (Vite)
npm run dev
```

Open the link Vite prints (usually http://localhost:5173).

## Classroom features covered

- Products page loaded from the server with loading and error states
- Pagination (8 books per page) and search
- View page with details, Add to Wishlist and Add to Cart
- Wishlist page (remove, or move to cart)
- Cart page (increment, decrement, remove, empty cart, checkout)
- Header with live cart and wishlist counts, Footer, and a 404 page
- Redux Toolkit slices with `createAsyncThunk` and Axios
- SweetAlert2 messages

## Extra features

- Category filter and sorting (price low/high, title A-Z), combined with search
- Discount badges, star ratings and average rating on every book
- Reader reviews: read and post reviews (POST to `/reviews`)
- Heart button on every card to add or remove from the wishlist
- Cart and wishlist are saved in `localStorage`, so they survive a refresh
- Checkout form with validation and a delivery charge (free above Rs. 499)
- Orders are saved to JSON Server (POST `/orders`) and shown on the My Orders page
- Admin page to add and delete books (POST and DELETE on `/books`)
- The View page loads the book by id from the server, so it works after a refresh
- Fallback image when a book cover fails to load

## Project structure

```
db.json                      JSON Server database (books, reviews, orders)
src/
  main.jsx, App.jsx          Entry point and routes
  components/                Header, Footer, BookCard, Rating
  pages/                     Products, View, Cart, Wishlist, Orders, Admin, PageNotFound
  redux/
    cartStore.js             configureStore
    Slices/                  productSlice, cartSlice, wishlistSlice, reviewSlice, orderSlice
  services/api.js            JSON Server base URL
  utils/helpers.js           Price formatting, discount and rating helpers
```

## JSON Server endpoints used

| Method | Endpoint        | Used for                 |
| ------ | --------------- | ------------------------ |
| GET    | `/books`        | Products and Admin pages |
| GET    | `/books/:id`    | View page                |
| POST   | `/books`        | Admin - add a book       |
| DELETE | `/books/:id`    | Admin - delete a book    |
| GET    | `/reviews`      | Ratings and reviews      |
| POST   | `/reviews`      | Post a review            |
| GET    | `/orders`       | My Orders page           |
| POST   | `/orders`       | Checkout                 |

Book covers are loaded from the Open Library covers service. If a cover is missing or you are offline, a placeholder is shown instead.
