// Delivery is free above this amount, otherwise a small charge is added
export const FREE_SHIPPING_LIMIT = 499;
export const SHIPPING_CHARGE = 49;

// 1499 -> ₹1,499
export const formatPrice = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

// Discount percentage between original price and selling price
export const getDiscount = (book) => {
  if (book.originalPrice > book.price) {
    return Math.round((1 - book.price / book.originalPrice) * 100);
  }
  return 0;
};

// Average rating and number of reviews for one book
export const getAverageRating = (reviews, bookId) => {
  const bookReviews = reviews.filter((review) => String(review.bookId) === String(bookId));
  if (bookReviews.length === 0) return { average: 0, count: 0 };
  const total = bookReviews.reduce((sum, review) => sum + Number(review.rating), 0);
  return { average: total / bookReviews.length, count: bookReviews.length };
};

// Shown when a book cover image fails to load
const placeholderSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
<rect width="300" height="400" fill="#e9ecef"/>
<text x="150" y="205" font-family="Arial" font-size="22" text-anchor="middle" fill="#6c757d">No Cover</text>
</svg>`;
export const PLACEHOLDER_COVER = `data:image/svg+xml;utf8,${encodeURIComponent(placeholderSvg)}`;

export const handleImageError = (event) => {
  event.currentTarget.onerror = null; // avoid an endless error loop
  event.currentTarget.src = PLACEHOLDER_COVER;
};
