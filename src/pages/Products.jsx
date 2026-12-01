import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import { useDispatch, useSelector } from 'react-redux';
import { filterByCategory, getAllProducts, sortProducts } from '../redux/Slices/productSlice';
import { getReviews } from '../redux/Slices/reviewSlice';
import Header from '../components/Header';
import BookCard from '../components/BookCard';
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// Shows one page of books. It is given a "key" by Products, so the page number
// goes back to 1 automatically whenever the search, category or sorting changes.
function BookGrid({ books, reviews }) {

  //Pagination simple logic
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;
  const totalPages = Math.ceil(books.length / productsPerPage);
  const currentPageLastIndex = currentPage * productsPerPage;
  const currentPageFirstIndex = currentPageLastIndex - productsPerPage;
  const currentProducts = books.slice(currentPageFirstIndex, currentPageLastIndex);

  const navigateNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  }
  const navigatePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  }

  if (books.length === 0) {
    return <div className="text-center py-5 text-muted fs-5">No books match your search.</div>
  }

  return (
    <>
      <div className="row g-4">
        {
          currentProducts.map((book) => (
            <div className="col-12 col-sm-6 col-lg-3" key={book.id}>
              <BookCard book={book} reviews={reviews} />
            </div>
          ))}
      </div>
      <div className="text-center py-4 fs-4">
        <button className="btn btn-outline-primary me-3" onClick={navigatePrevPage} disabled={currentPage === 1}>
          <FontAwesomeIcon icon={faBackward} />
        </button>
        {currentPage} of {totalPages}
        <button className="btn btn-outline-primary ms-3" onClick={navigateNextPage} disabled={currentPage === totalPages}>
          <FontAwesomeIcon icon={faForward} />
        </button>
      </div>
    </>
  )
}

function Products() {

  const { loading, allProducts, dummyAllProducts, error, searchText, category, sortBy } = useSelector((state) => state.productReducer);
  const { allReviews } = useSelector((state) => state.reviewReducer);
  const dispatch = useDispatch();

  // All the different categories found in the books
  const categories = ["All", ...new Set(dummyAllProducts.map((book) => book.category))];

  useEffect(() => {
    dispatch(getAllProducts());
    dispatch(getReviews());
  }, [dispatch]);

  return (
    <>
      <Header insideProduct={true} />
      <div className='container my-4'>

        {/* Banner */}
        <div className="hero p-4 p-md-5 mb-4 text-center text-md-start">
          <h1 className="fw-bold">Find your next great read</h1>
          <p className="mb-0 fs-5">Fiction, self-help, tech and more. Free delivery on orders above ₹499.</p>
        </div>

        {loading && dummyAllProducts.length === 0 ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2 text-muted">Loading books...</p>
          </div>
        ) : error ? (
          <div className="text-center py-5">
            <p className="text-danger fs-5">{error}</p>
            <button className="btn btn-primary" onClick={() => dispatch(getAllProducts())}>Try again</button>
          </div>
        ) : (
          <>
            {/* Category buttons and sorting */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
              <div className="d-flex flex-wrap gap-2">
                {categories.map((name) => (
                  <button
                    key={name}
                    onClick={() => dispatch(filterByCategory(name))}
                    className={`btn btn-sm rounded-pill ${category === name ? 'btn-primary' : 'btn-outline-primary'}`}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <select
                value={sortBy}
                onChange={(e) => dispatch(sortProducts(e.target.value))}
                className="form-select w-auto"
                aria-label="Sort books"
              >
                <option value="default">Sort by: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="title">Title: A to Z</option>
              </select>
            </div>

            <BookGrid key={`${searchText}|${category}|${sortBy}`} books={allProducts} reviews={allReviews} />
          </>
        )}
      </div>
    </>
  );
}

export default Products
