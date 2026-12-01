import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Badge from 'react-bootstrap/Badge';
import { faBookOpen, faCartShopping, faGear, faHeart, faReceipt } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useDispatch, useSelector } from 'react-redux';
import { searchProducts } from '../redux/Slices/productSlice';

function Header({ insideProduct }) {
  const userWishlist = useSelector(state => state.WishlistReducer)
  const userCart = useSelector(state => state.cartReducer)
  const { searchText } = useSelector(state => state.productReducer)
  const dispatch = useDispatch();

  return (
    <Navbar expand="lg" className="site-header sticky-top">
      <Container>
        <Navbar.Brand>
          <Link to="/" className="text-decoration-none fw-bold brand-text">
            <FontAwesomeIcon icon={faBookOpen} className="me-2" />BookNest
          </Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto align-items-lg-center">
            {insideProduct && <Nav.Item className="me-lg-3 my-2 my-lg-0">
              <input
                value={searchText}
                onChange={(e) => dispatch(searchProducts(e.target.value))}
                type="text"
                className="form-control"
                placeholder="Search by title or author"
              />
            </Nav.Item>}
            <Link to="/orders" className="nav-link">
              <FontAwesomeIcon icon={faReceipt} className="me-2 text-primary" />Orders
            </Link>
            <Link to="/wishlist" className="nav-link">
              <FontAwesomeIcon icon={faHeart} className="me-2 text-danger" />Wishlist{' '}
              <Badge pill bg="danger">{userWishlist?.length}</Badge>
            </Link>
            <Link to="/cart" className="nav-link">
              <FontAwesomeIcon icon={faCartShopping} className="me-2 text-success" />Cart{' '}
              <Badge pill bg="success">{userCart?.length}</Badge>
            </Link>
            <Link to="/admin" className="nav-link">
              <FontAwesomeIcon icon={faGear} className="me-2 text-secondary" />Admin
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

  )
}

export default Header
