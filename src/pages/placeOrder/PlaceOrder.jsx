import React, { useContext, useState } from 'react'
import './placeOrder.css'
import { StoreContext } from '../../Context/StoreContextObj'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {
  const { getTotalCartAmount, cartItems, food_list, placeOrder } = useContext(StoreContext)
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })

  const onChangeHandler = (event) => {
    const { name, value } = event.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const deliveryFee = 2
  const subtotal = getTotalCartAmount()
  const total = subtotal + deliveryFee

  const onSubmitHandler = (event) => {
    event.preventDefault()
    if (subtotal === 0) return
    placeOrder(formData)
    navigate('/myorders')
  }

  if (subtotal === 0) {
    return (
      <div className='cart-empty place-order-empty'>
        <h2>Your cart is empty</h2>
        <p>Add items to your cart before placing an order.</p>
        <button onClick={() => navigate('/')}>Browse Menu</button>
      </div>
    )
  }

  return (
    <form className='place-order' onSubmit={onSubmitHandler}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input type="text" name="firstName" value={formData.firstName} onChange={onChangeHandler} placeholder='First name' required />
          <input type="text" name="lastName" value={formData.lastName} onChange={onChangeHandler} placeholder='Last name' required />
        </div>
        <input type="email" name="email" value={formData.email} onChange={onChangeHandler} placeholder='Email address' required />
        <input type="text" name="street" value={formData.street} onChange={onChangeHandler} placeholder='Street' required />
        <div className="multi-fields">
          <input type="text" name="city" value={formData.city} onChange={onChangeHandler} placeholder='City' required />
          <input type="text" name="state" value={formData.state} onChange={onChangeHandler} placeholder='State' required />
        </div>
        <div className="multi-fields">
          <input type="text" name="zipcode" value={formData.zipcode} onChange={onChangeHandler} placeholder='Zip code' required />
          <input type="text" name="country" value={formData.country} onChange={onChangeHandler} placeholder='Country' required />
        </div>
        <input type="tel" name="phone" value={formData.phone} onChange={onChangeHandler} placeholder='Phone' required />
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            {food_list.map(item => {
              if (cartItems[item._id] > 0) {
                return (
                  <div className="place-order-summary-item" key={item._id}>
                    <p>{item.name} x {cartItems[item._id]}</p>
                    <p>Rs {item.price * cartItems[item._id]}</p>
                  </div>
                )
              }
              return null
            })}
            <hr />
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>Rs {subtotal}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>Rs {deliveryFee}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>Rs {total}</b>
            </div>
          </div>
          <button type="submit">PROCEED TO PLACE ORDER</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
