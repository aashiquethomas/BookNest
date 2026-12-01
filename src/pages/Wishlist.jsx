import Card from 'react-bootstrap/Card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeartCircleXmark, faCartPlus, faHeart } from '@fortawesome/free-solid-svg-icons';
import Header from '../components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { removeFromWishlist } from '../redux/Slices/wishlistSlice';
import Swal from 'sweetalert2';
import { addCart } from '../redux/Slices/cartSlice';
import { formatPrice, handleImageError } from '../utils/helpers';

function Wishlist() {

  const userWishlist = useSelector(state => state.WishlistReducer)
  const userCart = useSelector(state => state.cartReducer)

  const dispatch = useDispatch()

  // move the book from wishlist to cart
  const handleCart = (product) => {
    // check the product in the cart
    const existingItem = userCart.find(item => item?.id === product?.id)
    dispatch(addCart(product))
    dispatch(removeFromWishlist(product))
    Swal.fire({
      title: "success",
      text: existingItem ? `${existingItem.title} quantity incremented` : "Book moved to your cart",
      icon: "success",
      confirmButtonText: "Ok"
    })
  }

  return (
    <>
      <Header />
      <div className='container my-5'>
        {
          userWishlist?.length > 0 ?
            <>
              <h1 className='text-center text-primary fw-bold mb-4'>User's Wishlist</h1>
              <div className="row g-4">
                {/* Duplicate column according to products */}
                {
                  userWishlist.map(item => (
                    <div className="col-12 col-sm-6 col-lg-3" key={item.id}>
                      {/* Cards */}
                      <Card className="book-card h-100 shadow-sm border-0">
                        <Card.Img className="book-cover" variant="top" src={item?.image} alt={item?.title} onError={handleImageError} />
                        <Card.Body className='text-center d-flex flex-column'>
                          <Card.Title className="fs-6 fw-bold">{item?.title}</Card.Title>
                          <p className="text-muted small mb-1">by {item?.author}</p>
                          <p className="fw-bold text-primary fs-5">{formatPrice(item?.price)}</p>
                          <div className="d-flex justify-content-evenly mt-auto">
                            <button onClick={() => dispatch(removeFromWishlist(item))} className="btn btn-danger" aria-label="Remove from wishlist">
                              <FontAwesomeIcon icon={faHeartCircleXmark} />
                            </button>
                            <button onClick={() => handleCart(item)} className="btn btn-success" aria-label="Move to cart">
                              <FontAwesomeIcon icon={faCartPlus} />
                            </button>
                          </div>
                        </Card.Body>
                      </Card>
                    </div>
                  ))
                }
              </div>
            </>
            :
            <div className='d-flex justify-content-center align-items-center flex-column py-5'>
              <FontAwesomeIcon icon={faHeart} className="empty-state-icon mb-3" />
              <h1>Your wishlist is empty</h1>
              <p className="text-muted">Tap the heart on any book to save it here.</p>
              <Link to={'/'} className='btn btn-primary'>Browse books</Link>
            </div>
        }
      </div>
    </>
  )
}

export default Wishlist
