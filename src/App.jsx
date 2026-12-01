import { Route, Routes } from 'react-router'
import './App.css'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Orders from './pages/Orders'
import Admin from './pages/Admin'
import PageNotFound from './pages/PageNotFound'
import View from './pages/View'

import Footer from './components/Footer'

function App() {
  return (
    <div className="app-wrapper">
      <main className="app-content">
        <Routes>
          <Route path='/' element={<Products />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/wishlist' element={<Wishlist />} />
          <Route path='/orders' element={<Orders />} />
          <Route path='/admin' element={<Admin />} />
          <Route path='/product/:id' element={<View />} />
          <Route path='*' element={<PageNotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
