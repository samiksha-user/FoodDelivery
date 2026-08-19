import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../Context/StoreContextObj'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const { cartItems, food_list, removeFromCart, addToCart, removeItemFromCart, getTotalCartAmount, clearCart } = useContext(StoreContext)
  const navigate = useNavigate()

  const deliveryFee = 2
  const subtotal = getTotalCartAmount()
  const total = subtotal + deliveryFee

  return (
    <div className='cart'>
      {subtotal === 0 ? (
        <div className='cart-empty'>
          <h2>Your cart is empty</h2>
          <p>Add some delicious items from our menu to get started.</p>
          <button onClick={() => navigate("/")}>Browse Menu</button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            <div className="cart-items-title">
              <p>Items</p>
              <p>Title</p>
              <p>Price</p>
              <p>Quantity</p>
              <p>Total</p>
              <p>Remove</p>
            </div>
            <br />
            <hr />
            {food_list.map((item) => {
              if (cartItems[item._id] > 0) {
                return (
                  <div key={item._id}>
                    <div className="cart-items-title cart-items-item">
                      <img src={item.image} alt={item.name} />
                      <p>{item.name}</p>
                      <p>Rs {item.price}</p>
                      <p className='cart-item-quantity'>
                        <button onClick={() => removeFromCart(item._id)}>-</button>
                        <span>{cartItems[item._id]}</span>
                        <button onClick={() => addToCart(item._id)}>+</button>
                      </p>
                      <p>Rs {item.price * cartItems[item._id]}</p>
                      <p onClick={() => removeItemFromCart(item._id)} className='cart-item-remove'>
                        <img src={assets.cross_icon} alt="Remove" />
                      </p>
                    </div>
                    <hr />
                  </div>
                )
              }
              return null
            })}
          </div>
          <div className="cart-bottom">
            <div className="cart-total">
              <h2>Cart Totals</h2>
              <div>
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
              <button onClick={() => navigate("/order")}>PROCEED TO CHECKOUT</button>
            </div>
            <div className="cart-promocode">
              <div>
                <p>If you have a promo code, Enter it here</p>
                <div className="cart-promocode-input">
                  <input type="text" placeholder='promo code' />
                  <button>Submit</button>
                </div>
              </div>
            </div>
          </div>
          <div className="cart-clear">
            <button onClick={clearCart}>Clear Cart</button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart
