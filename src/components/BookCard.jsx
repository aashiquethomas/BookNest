import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartPlus, faHeart } from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';
import Rating from './Rating';
import { addCart } from '../redux/Slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '../redux/Slices/wishlistSlice';
import { formatPrice, getAverageRating, getDiscount, handleImageError } from '../utils/helpers';

function BookCard({ book, reviews }) {
  const dispatch = useDispatch()
  const userWishlist = useSelector(state => state.WishlistReducer)

  const inWishlist = userWishlist.some(item => item.id === book.id)
  const { average, count } = getAverageRating(reviews, book.id)
  const discount = getDiscount(book)

  // heart button - add if not in wishlist, otherwise remove
  const handleWishlist = () => {
    if (inWishlist) {
      dispatch(removeFromWishlist(book))
    } else {
      dispatch(addToWishlist(book))
    }
  }

  const handleCart = () => {
    dispatch(addCart(book))
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Added to your cart",
      showConfirmButton: false,
      timer: 1500
    })
  }

  return (
    <Card className="book-card h-100 shadow-sm border-0">
      <div className="position-relative">
        {discount > 0 && (
          <Badge bg="danger" className="position-absolute top-0 start-0 m-2">{discount}% OFF</Badge>
        )}
        <button
          type="button"
          onClick={handleWishlist}
          className="wish-btn btn btn-light rounded-circle shadow-sm"
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <FontAwesomeIcon icon={faHeart} className={inWishlist ? "text-danger" : "text-secondary"} />
        </button>
        <Card.Img variant="top" className="book-cover" src={book.image} alt={book.title} onError={handleImageError} />
      </div>
      <Card.Body className="d-flex flex-column">
        <Badge bg="light" text="dark" className="align-self-start mb-2 border">{book.category}</Badge>
        <Card.Title className="fs-6 fw-bold">{book.title}</Card.Title>
        <Card.Subtitle className="text-muted small mb-2">by {book.author}</Card.Subtitle>
        <Rating value={average} count={count} />
        <div className="mt-2">
          <span className="fs-5 fw-bold text-primary">{formatPrice(book.price)}</span>
          {discount > 0 && (
            <small className="text-muted text-decoration-line-through ms-2">{formatPrice(book.originalPrice)}</small>
          )}
        </div>
        <div className="d-flex gap-2 mt-auto pt-3">
          <Link to={`/product/${book.id}`} className="btn btn-primary flex-fill">View</Link>
          <button type="button" onClick={handleCart} className="btn btn-success" aria-label="Add to cart">
            <FontAwesomeIcon icon={faCartPlus} />
          </button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default BookCard
