import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import Header from '../components/Header';
import { addProduct, deleteProduct, getAllProducts } from '../redux/Slices/productSlice';
import { formatPrice, handleImageError } from '../utils/helpers';

const emptyForm = {
  title: "",
  author: "",
  category: "",
  price: "",
  originalPrice: "",
  image: "",
  description: ""
}

// Simple admin page - add new books and delete old ones (POST and DELETE on JSON Server)
function Admin() {

  const { dummyAllProducts, error } = useSelector(state => state.productReducer)
  const dispatch = useDispatch()
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    dispatch(getAllProducts())
  }, [dispatch])

  const categories = [...new Set(dummyAllProducts.map((book) => book.category))]

  // one handler for every input - the input's name matches the key in the form object
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAddBook = async (e) => {
    e.preventDefault()

    if (!form.title.trim() || !form.author.trim() || !form.category.trim() || !form.description.trim()) {
      Swal.fire({ title: "Missing details", text: "Please fill in title, author, category and description", icon: "warning" })
      return
    }
    const price = Number(form.price)
    if (!price || price <= 0) {
      Swal.fire({ title: "Invalid price", text: "Please enter a valid price", icon: "warning" })
      return
    }
    const originalPrice = form.originalPrice ? Number(form.originalPrice) : price

    try {
      await dispatch(addProduct({
        title: form.title.trim(),
        author: form.author.trim(),
        category: form.category.trim(),
        price,
        originalPrice: originalPrice >= price ? originalPrice : price,
        image: form.image.trim(),
        description: form.description.trim()
      })).unwrap()
      setForm(emptyForm)
      Swal.fire({ title: "Added", text: "The book has been added to the store", icon: "success" })
    } catch {
      Swal.fire({ title: "Error", text: "Could not add the book. Is JSON Server running?", icon: "error" })
    }
  }

  const handleDelete = (book) => {
    Swal.fire({
      title: "Delete this book?",
      text: book.title,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await dispatch(deleteProduct(book.id)).unwrap()
        } catch {
          Swal.fire({ title: "Error", text: "Could not delete the book", icon: "error" })
        }
      }
    })
  }

  return (
    <>
      <Header />
      <div className="container my-5">
        <h1 className="text-center text-primary fw-bold mb-4">Admin Panel</h1>
        {error && <p className="text-center text-danger">{error}</p>}

        <div className="row g-4">
          {/* Add book form */}
          <div className="col-lg-5">
            <form onSubmit={handleAddBook} className="border rounded shadow-sm bg-white p-4">
              <h5 className="fw-bold mb-3">Add a new book</h5>
              <div className="mb-2">
                <input name="title" type="text" className="form-control" placeholder="Title" value={form.title} onChange={handleChange} />
              </div>
              <div className="mb-2">
                <input name="author" type="text" className="form-control" placeholder="Author" value={form.author} onChange={handleChange} />
              </div>
              <div className="mb-2">
                <input name="category" type="text" list="category-list" className="form-control" placeholder="Category" value={form.category} onChange={handleChange} />
                <datalist id="category-list">
                  {categories.map((name) => <option key={name} value={name} />)}
                </datalist>
              </div>
              <div className="row g-2 mb-2">
                <div className="col">
                  <input name="price" type="number" min="1" className="form-control" placeholder="Price (₹)" value={form.price} onChange={handleChange} />
                </div>
                <div className="col">
                  <input name="originalPrice" type="number" min="1" className="form-control" placeholder="MRP (₹)" value={form.originalPrice} onChange={handleChange} />
                </div>
              </div>
              <div className="mb-2">
                <input name="image" type="url" className="form-control" placeholder="Cover image URL (optional)" value={form.image} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <textarea name="description" rows="3" className="form-control" placeholder="Short description" value={form.description} onChange={handleChange}></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                <FontAwesomeIcon icon={faPlus} className="me-2" />Add Book
              </button>
            </form>
          </div>

          {/* Book list */}
          <div className="col-lg-7">
            <div className="border rounded shadow-sm bg-white p-3">
              <h5 className="fw-bold mb-3">All books ({dummyAllProducts.length})</h5>
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Cover</th>
                      <th>Title</th>
                      <th>Price</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dummyAllProducts.map((book) => (
                      <tr key={book.id}>
                        <td><img className="cart-thumb" src={book.image} alt={book.title} onError={handleImageError} /></td>
                        <td>
                          {book.title}
                          <small className="d-block text-muted">{book.author}</small>
                        </td>
                        <td>{formatPrice(book.price)}</td>
                        <td>
                          <button onClick={() => handleDelete(book)} className="btn btn-sm btn-outline-danger" aria-label="Delete book">
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Admin
