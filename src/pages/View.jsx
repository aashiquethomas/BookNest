import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import Spinner from 'react-bootstrap/Spinner';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faCartPlus, faHeart } from '@fortawesome/free-solid-svg-icons';
import Header from '../components/Header';
import Rating from '../components/Rating';
import { addToWishlist } from '../redux/Slices/wishlistSlice';
import { addCart } from '../redux/Slices/cartSlice';
import { addReview, getReviews } from '../redux/Slices/reviewSlice';
import { BASE_URL } from '../services/api';
import { formatPrice, getAverageRating, getDiscount, handleImageError } from '../utils/helpers';

function View() {

  const { id } = useParams()

  // the book is loaded from JSON Server, so this page also works after a refresh
  const [book, setBook] = useState(null)
  const [status, setStatus] = useState("loading") // loading | ready | error

  const [reviewName, setReviewName] = useState("")
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState("")

  const usersWishlist = useSelector(state => state.WishlistReducer)
  const userCart = useSelector(state => state.cartReducer)
  const { allReviews } = useSelector(state => state.reviewReducer)

  const dispatch = useDispatch()

  useEffect(() => {
    let ignore = false
    axios.get(`${BASE_URL}/books/${id}`)
      .then(response => {
        if (!ignore) {
          setBook(response.data)
          setStatus("ready")
        }
      })
      .catch(() => {
        if (!ignore) setStatus("error")
      })
    dispatch(getReviews())
    return () => { ignore = true }
  }, [id, dispatch])

  const handleWishlist = () => {
    // check the product in the wishlist
    const existingItem = usersWishlist.find(item => item.id === book.id)
    if (existingItem) {
      Swal.fire({
        title: "Sorry",
        text: "Book already in your Wishlist",
        icon: "error",
        confirmButtonText: "ok"
      })
    } else {
      dispatch(addToWishlist(book))
      Swal.fire({
        title: "Added",
        text: "Book added to your Wishlist",
        icon: "success",
        confirmButtonText: "Ok"
      })
    }
  }

  const handleCart = () => {
    // check the product in the cart
    const existingItem = userCart.find(item => item.id === book.id)
    dispatch(addCart(book))
    Swal.fire({
      title: "success",
      text: existingItem ? `${existingItem.title} quantity incremented` : "Book added to your cart",
      icon: "success",
      confirmButtonText: "Ok"
    })
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    if (!reviewName.trim() || !reviewComment.trim()) {
      Swal.fire({ title: "Oops", text: "Please enter your name and a comment", icon: "warning" })
      return
    }
    try {
      await dispatch(addReview({
        bookId: book.id,
        name: reviewName.trim(),
        rating: Number(reviewRating),
        comment: reviewComment.trim(),
        date: new Date().toISOString()
      })).unwrap()
      setReviewName("")
      setReviewRating(5)
      setReviewComment("")
      Swal.fire({ title: "Thank you!", text: "Your review has been posted", icon: "success" })
    } catch {
      Swal.fire({ title: "Error", text: "Could not post your review. Is JSON Server running?", icon: "error" })
    }
  }

  if (status === "loading") {
    return (
      <>
        <Header />
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      </>
    )
  }

  if (status === "error" || !book) {
    return (
      <>
        <Header />
        <div className="text-center py-5">
          <h3>Book not found</h3>
          <p className="text-muted">The book may have been removed, or JSON Server is not running.</p>
          <Link to="/" className="btn btn-primary">Back to books</Link>
        </div>
      </>
    )
  }

  const bookReviews = allReviews.filter(item => String(item.bookId) === String(book.id)).reverse()
  const { average, count } = getAverageRating(allReviews, book.id)
  const discount = getDiscount(book)

  return (
    <>
      <div>
        <Header />
        <div className="container my-4">
          <Link to="/" className="btn btn-link text-decoration-none ps-0 mb-3">
            <FontAwesomeIcon icon={faArrowLeft} className="me-2" />Back to books
          </Link>
          <div className="row align-items-center g-4">
            <div className="col-lg-5 text-center">
              <img className="img-fluid detail-cover shadow rounded" src={book.image} alt={book.title} onError={handleImageError} />

              <div className="mt-4 d-flex justify-content-evenly">
                <button onClick={handleWishlist} className="btn btn-danger">
                  <FontAwesomeIcon icon={faHeart} className="me-2" />Add to Wishlist
                </button>
                <button onClick={handleCart} className="btn btn-success">
                  <FontAwesomeIcon icon={faCartPlus} className="me-2" />Add to Cart
                </button>
              </div>

            </div>
            <div className="col-lg-7">
              <h2 className="fw-bold">{book.title}</h2>
              <h5 className="text-muted">by {book.author}</h5>
              <div className="mb-3"><Rating value={average} count={count} /></div>
              <h3 className="fw-bold text-primary">
                {formatPrice(book.price)}
                {discount > 0 && (
                  <>
                    <small className="fs-6 text-muted text-decoration-line-through ms-3">{formatPrice(book.originalPrice)}</small>
                    <span className="badge bg-danger ms-3 fs-6">{discount}% OFF</span>
                  </>
                )}
              </h3>
              <h5 className="mt-3">Category : <span className="badge bg-secondary">{book.category}</span></h5>
              <h5 className="mt-3">About this book</h5>
              <p className="fs-5">{book.description}</p>
            </div>
          </div>

          {/* Reviews */}
          <div className="row mt-5 g-4">
            <div className="col-lg-7">
              <h4 className="fw-bold">Reader Reviews ({bookReviews.length})</h4>
              {bookReviews.length === 0 && <p className="text-muted">No reviews yet. Be the first to review this book!</p>}
              {
                bookReviews.map((item) => (
                  <div key={item.id} className="border rounded shadow-sm bg-white my-3 p-3">
                    <div className="d-flex justify-content-between flex-wrap">
                      <span className="fw-bolder">{item.name}</span>
                      <small className="text-muted">{new Date(item.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</small>
                    </div>
                    <Rating value={item.rating} />
                    <p className="mb-0 mt-2">{item.comment}</p>
                  </div>
                ))
              }
            </div>

            <div className="col-lg-5">
              <form onSubmit={handleReviewSubmit} className="border rounded shadow-sm bg-white p-4">
                <h5 className="fw-bold">Write a review</h5>
                <div className="mb-3">
                  <label htmlFor="reviewName" className="form-label">Your name</label>
                  <input id="reviewName" type="text" className="form-control" value={reviewName} onChange={(e) => setReviewName(e.target.value)} />
                </div>
                <div className="mb-3">
                  <label htmlFor="reviewRating" className="form-label">Rating</label>
                  <select id="reviewRating" className="form-select" value={reviewRating} onChange={(e) => setReviewRating(e.target.value)}>
                    <option value={5}>5 - Excellent</option>
                    <option value={4}>4 - Very good</option>
                    <option value={3}>3 - Good</option>
                    <option value={2}>2 - Fair</option>
                    <option value={1}>1 - Poor</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="reviewComment" className="form-label">Comment</label>
                  <textarea id="reviewComment" rows="3" className="form-control" value={reviewComment} onChange={(e) => setReviewComment(e.target.value)}></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">Post review</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default View
