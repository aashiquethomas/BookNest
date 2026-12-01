import { Link, useNavigate } from "react-router"
import Header from "../components/Header"
import { useDispatch, useSelector } from "react-redux"
import { decrementCart, emptyCart, incrementCart, removeCartItem } from "../redux/Slices/cartSlice"
import { placeOrder } from "../redux/Slices/orderSlice"
import { useState } from "react"
import Swal from "sweetalert2"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCartShopping, faMinus, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons"
import { FREE_SHIPPING_LIMIT, SHIPPING_CHARGE, formatPrice, handleImageError } from "../utils/helpers"

function Cart() {

  const userCart = useSelector(state => state.cartReducer)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // delivery details for the order
  const [customerName, setCustomerName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [placing, setPlacing] = useState(false)

  // totals are calculated directly from the cart (no extra state needed)
  const cartTotal = userCart.reduce((acc, curr) => acc + curr.totalPrice, 0)
  const shipping = cartTotal >= FREE_SHIPPING_LIMIT || cartTotal === 0 ? 0 : SHIPPING_CHARGE
  const grandTotal = cartTotal + shipping

  const handleDecrementCart = (product) => {
    if (product.quantity > 1) {
      dispatch(decrementCart(product.id))
    } else {
      dispatch(removeCartItem(product.id))
    }
  }

  const handleEmptyCart = () => {
    Swal.fire({
      title: "Empty your cart?",
      text: "All books will be removed from the cart",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, empty it"
    }).then((result) => {
      if (result.isConfirmed) dispatch(emptyCart())
    })
  }

  const handleCheckout = async (e) => {
    e.preventDefault()

    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      Swal.fire({ title: "Missing details", text: "Please fill in your name, phone and address", icon: "warning" })
      return
    }
    if (!/^[0-9]{10}$/.test(phone.trim())) {
      Swal.fire({ title: "Invalid phone", text: "Please enter a 10 digit phone number", icon: "warning" })
      return
    }

    const order = {
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      items: userCart.map(item => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      subtotal: cartTotal,
      shipping,
      total: grandTotal,
      status: "Placed",
      date: new Date().toISOString()
    }

    setPlacing(true)
    try {
      await dispatch(placeOrder(order)).unwrap()
      dispatch(emptyCart())
      await Swal.fire({
        title: "Order placed successfully",
        text: "Thank you for purchasing from us",
        icon: "success",
        confirmButtonText: "View my orders"
      })
      navigate('/orders')
    } catch {
      setPlacing(false)
      Swal.fire({
        title: "Order failed",
        text: "Could not place your order. Please make sure JSON Server is running.",
        icon: "error"
      })
    }
  }

  return (
    <>
      <Header />
      {
        userCart.length > 0 ?
          <div className='container my-5'>
            <h1 className='text-center text-primary fw-bold mb-4'>User's Cart</h1>
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="border border-2 border-primary rounded-3 p-3 shadow-lg bg-white">
                  <div className="table-responsive">
                    <table className="table align-middle">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Book</th>
                          <th>Image</th>
                          <th>Quantity</th>
                          <th>Price</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {
                          userCart.map((item, index) => (
                            <tr key={item?.id}>
                              <td>{index + 1}</td>
                              <td>{item?.title}</td>
                              <td><img className="cart-thumb" src={item?.image} alt={item?.title} onError={handleImageError} /></td>
                              <td>
                                <div className='d-flex align-items-center'>
                                  <button onClick={() => handleDecrementCart(item)} className='btn btn-outline-secondary btn-sm' aria-label="Decrease quantity">
                                    <FontAwesomeIcon icon={faMinus} />
                                  </button>
                                  <input value={item?.quantity} type="text" className='form-control form-control-sm qty-input mx-1' readOnly />
                                  <button onClick={() => dispatch(incrementCart(item?.id))} className='btn btn-outline-secondary btn-sm' aria-label="Increase quantity">
                                    <FontAwesomeIcon icon={faPlus} />
                                  </button>
                                </div>
                              </td>
                              <td>{formatPrice(item?.totalPrice)}</td>
                              <td className='text-center'>
                                <button onClick={() => dispatch(removeCartItem(item?.id))} className="btn btn-sm btn-outline-danger" aria-label="Remove book">
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              </td>
                            </tr>
                          ))
                        }
                      </tbody>
                    </table>
                    <div className='float-end p-3'>
                      <button onClick={handleEmptyCart} className='btn btn-danger'>Empty Cart</button>
                      <Link to={"/"} className='btn btn-primary ms-3'>Shop more</Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <form onSubmit={handleCheckout} className="border border-2 border-primary rounded-3 p-4 shadow-lg bg-white">
                  <h4 className="fw-bold text-center">Order Summary</h4>
                  <div className="d-flex justify-content-between">
                    <span>Subtotal</span><span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Delivery</span>
                    <span>{shipping === 0 ? <span className="text-success">FREE</span> : formatPrice(shipping)}</span>
                  </div>
                  {shipping > 0 && (
                    <small className="text-muted">Add {formatPrice(FREE_SHIPPING_LIMIT - cartTotal)} more for free delivery</small>
                  )}
                  <hr />
                  <h4 className="d-flex justify-content-between">
                    <span>Total</span><span className='text-danger'>{formatPrice(grandTotal)}</span>
                  </h4>
                  <hr />

                  <h6 className="fw-bold">Delivery details</h6>
                  <div className="mb-2">
                    <input type="text" className="form-control" placeholder="Full name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                  </div>
                  <div className="mb-2">
                    <input type="tel" className="form-control" placeholder="Phone (10 digits)" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  <div className="mb-3">
                    <textarea rows="3" className="form-control" placeholder="Delivery address" value={address} onChange={(e) => setAddress(e.target.value)}></textarea>
                  </div>
                  <button type="submit" disabled={placing} className='btn btn-success w-100'>
                    {placing ? "Placing order..." : "Place Order"}
                  </button>
                </form>
              </div>
            </div>
          </div>
          :
          <div className='d-flex justify-content-center align-items-center flex-column py-5'>
            <FontAwesomeIcon icon={faCartShopping} className="empty-state-icon mb-3" />
            <h1>Your cart is empty</h1>
            <p className="text-muted">Looks like you haven't added any books yet.</p>
            <Link to={'/'} className='btn btn-primary'>Browse books</Link>
          </div>

      }
    </>
  )
}

export default Cart
