import { Link } from 'react-router'
import Header from '../components/Header'

function PageNotFound() {
  return (
    <>
      <Header />
      <div style={{ minHeight: "70vh" }} className="d-flex justify-content-center align-items-center flex-column">
        <h1 className="display-1 fw-bold text-primary">404</h1>
        <h3>Oops! Page not found</h3>
        <p className="text-muted">The page you are looking for does not exist.</p>
        <Link to={"/"} className='btn btn-primary mt-3'>Back to Home</Link>
      </div>
    </>
  )
}

export default PageNotFound
