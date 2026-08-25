import React, { useContext } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../Context/StoreContextObj'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const MyOrders = () => {
  const { orders, updateOrderStatus } = useContext(StoreContext)
  const navigate = useNavigate()

  if (orders.length === 0) {
    return (
      <div className='cart-empty my-orders-empty'>
        <h2>No orders yet</h2>
        <p>You have not placed any orders. Explore our menu and order your favourite food.</p>
        <button onClick={() => navigate('/')}>Browse Menu</button>
      </div>
    )
  }

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {orders.map(order => (
          <div className="my-orders-order" key={order._id}>
            <div className="my-orders-items">
              {order.items.map(item => (
                <div className="my-orders-item" key={item._id}>
                  <img src={item.image} alt={item.name} />
                  <p>{item.name} <span>x {item.quantity}</span></p>
                  <p>Rs {item.price * item.quantity}</p>
                </div>
              ))}
            </div>
            <div className="my-orders-details">
              <img src={assets.parcel_icon} alt="Parcel" />
              <p><b>Order ID:</b> {order._id}</p>
              <p><b>Amount:</b> Rs {order.amount}</p>
              <p><b>Address:</b> {order.address.firstName} {order.address.lastName}, {order.address.street}, {order.address.city}, {order.address.state} - {order.address.zipcode}, {order.address.country}</p>
              <p><b>Phone:</b> {order.address.phone}</p>
              <p><b>Ordered on:</b> {order.date}</p>
              <p className='my-orders-status'><b>Status:</b> {order.status}</p>
              <button onClick={() => updateOrderStatus(order._id)}>TRACK ORDER</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyOrders
