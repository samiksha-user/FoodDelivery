import React, { useContext } from 'react'
import './Dashboard.css'
import { StoreContext } from '../../Context/StoreContextObj'
import { assets } from '../../assets/assets'
import { Navigate, useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const { user, orders, cartItems, getTotalCartAmount, logout } = useContext(StoreContext)
  const navigate = useNavigate()

  if (!user) {
    return <Navigate to="/" replace />
  }

  const totalOrders = orders.length
  const totalSpent = orders.reduce((sum, order) => sum + order.amount, 0)
  const cartCount = Object.values(cartItems).reduce((sum, quantity) => sum + quantity, 0)
  const cartTotal = getTotalCartAmount()
  const recentOrders = orders.slice(0, 3)

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <div className='dashboard'>
      <div className="dashboard-header">
        <div className="dashboard-profile">
          <img src={assets.profile_icon} alt="Profile" />
          <div>
            <h2>Welcome back, {user.name}!</h2>
            <p>{user.email}</p>
          </div>
        </div>
        <span className="dashboard-badge">Active</span>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <img src={assets.bag_icon} alt="Orders" />
          <div>
            <h3>{totalOrders}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <img src={assets.parcel_icon} alt="Spent" />
          <div>
            <h3>Rs {totalSpent}</h3>
            <p>Total Spent</p>
          </div>
        </div>
        <div className="dashboard-stat-card clickable" onClick={() => navigate("/cart")} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") navigate("/cart") }}>
          <img src={assets.basket_icon} alt="Cart" />
          <div>
            <h3>{cartCount}</h3>
            <p>Items in Cart</p>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <img src={assets.selector_icon} alt="Cart total" />
          <div>
            <h3>Rs {cartTotal}</h3>
            <p>Cart Total</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h3>Recent Orders</h3>
          {recentOrders.length === 0 ? (
            <div className="dashboard-empty">
              <p>You haven't placed any orders yet.</p>
              <button onClick={() => navigate("/")}>Browse Menu</button>
            </div>
          ) : (
            <div className="dashboard-orders">
              {recentOrders.map(order => (
                <div className="dashboard-order" key={order._id}>
                  <div>
                    <p className="dashboard-order-id">{order._id}</p>
                    <p className="dashboard-order-date">{order.date}</p>
                  </div>
                  <div className="dashboard-order-right">
                    <span className="dashboard-order-status">{order.status}</span>
                    <p>Rs {order.amount}</p>
                  </div>
                </div>
              ))}
              <button className="dashboard-link-btn" onClick={() => navigate("/myorders")}>View All Orders</button>
            </div>
          )}
        </div>

        <div className="dashboard-panel">
          <h3>Quick Actions</h3>
          <div className="dashboard-actions">
            <button onClick={() => navigate("/")}>Browse Menu</button>
            <button onClick={() => navigate("/cart")}>Go to Cart</button>
            <button onClick={() => navigate("/myorders")}>My Orders</button>
            <button className="dashboard-logout" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
