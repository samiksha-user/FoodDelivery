import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContextObj'

const FoodItem = ({ id, name, description, price, image }) => {

    const { cartItems, addToCart, removeFromCart } = useContext(StoreContext)
    const itemCount = cartItems[id] || 0

    return (
        <div className='food-item'>
            <div className="food-item-img-container">
                <img className='food-item-image' src={image} alt={name} />
                {itemCount === 0 ?
                    <img className='add' onClick={() => addToCart(id)} src={assets.add_icon_white} alt="Add to cart" />
                    : <div className='food-item-counter'>
                        <button type='button' className='counter-btn' onClick={() => removeFromCart(id)} aria-label='Remove one from cart'>
                            <img src={assets.remove_icon_red} alt="Minus" />
                        </button>
                        <p>{itemCount}</p>
                        <button type='button' className='counter-btn' onClick={() => addToCart(id)} aria-label='Add one to cart'>
                            <img src={assets.add_icon_green} alt="Plus" />
                        </button>
                    </div>
                }
            </div>
            <div className="food-item-info">
                <div className="food-item-name-rating">
                    <p>{name}</p>
                    <img src={assets.rating_starts} alt="Rating" />
                </div>
                <p className='food-item-desc'>{description}</p>
                <p className="food-item-prices">Rs {price}</p>
            </div>
        </div>
    )
}

export default FoodItem
