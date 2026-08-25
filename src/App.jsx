import React, { useContext } from 'react'
import Navbar from './components/navbar/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home/Home'
import PlaceOrder from './pages/placeOrder/PlaceOrder'
import Cart from './pages/cart/Cart'
import MyOrders from './pages/myOrders/MyOrders'
import Dashboard from './pages/dashboard/Dashboard'
import About from './pages/about/About'
import Footer from './components/Footer/Footer'
import Login from './components/Login/Login'
import { StoreContext } from './Context/StoreContextObj'

const App = () => {
  const { showLogin } = useContext(StoreContext)

  return (
    <div className='app'>
      <Navbar />
      {showLogin ? <Login /> : null}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<PlaceOrder />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
