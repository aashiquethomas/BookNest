import { useEffect } from 'react';
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import Spinner from 'react-bootstrap/Spinner';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBoxOpen } from '@fortawesome/free-solid-svg-icons';
import Header from '../components/Header';
import { getOrders } from '../redux/Slices/orderSlice';
import { formatPrice } from '../utils/helpers';

function Orders() {

  const { loading, orders, error } = useSelector(state => state.orderReducer)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getOrders())
  }, [dispatch])

  // newest order first
  const latestFirst = [...orders].reverse()

  return (
    <>
      <Header />
      <div className='container my-5'>
        <h1 className='text-center text-primary fw-bold mb-4'>My Orders</h1>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : error ? (
          <div className="text-center py-5">
            <p className="text-danger fs-5">{error}</p>
            <button className="btn btn-primary" onClick={() => dispatch(getOrders())}>Try again</button>
          </div>
        ) : latestFirst.length === 0 ? (
          <div className='d-flex justify-content-center align-items-center flex-column py-5'>
            <FontAwesomeIcon icon={faBoxOpen} className="empty-state-icon mb-3" />
            <h2>No orders yet</h2>
            <p className="text-muted">Once you place an order it will show up here.</p>
            <Link to={'/'} className='btn btn-primary'>Start shopping</Link>
          </div>
        ) : (
          latestFirst.map((order) => (
            <div key={order.id} className="order-card card shadow-sm border-0 mb-4">
              <div className="card-body">
                <div className="d-flex justify-content-between flex-wrap gap-2">
                  <div>
                    <h5 className="mb-0">Order #{order.id}</h5>
                    <small className="text-muted">
                      {new Date(order.date).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </small>
                  </div>
                  <div>
                    <span className="badge bg-success fs-6">{order.status}</span>
                  </div>
                </div>
                <hr />
                <div className="table-responsive">
                  <table className="table table-sm mb-0">
                    <thead>
                      <tr>
                        <th>Book</th>
                        <th className="text-center">Qty</th>
                        <th className="text-end">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item) => (
                        <tr key={item.id}>
                          <td>{item.title}</td>
                          <td className="text-center">{item.quantity}</td>
                          <td className="text-end">{formatPrice(item.price * item.quantity)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <hr />
                <div className="d-flex justify-content-between flex-wrap gap-2">
                  <small className="text-muted">
                    Deliver to: {order.customerName}, {order.address} ({order.phone})
                  </small>
                  <div className="text-end">
                    <small className="text-muted d-block">Delivery: {order.shipping === 0 ? "FREE" : formatPrice(order.shipping)}</small>
                    <b>Total: {formatPrice(order.total)}</b>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  )
}

export default Orders
