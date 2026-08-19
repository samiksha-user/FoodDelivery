import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../Context/StoreContextObj'
import FoodItem from '../foodItem/FoodItem'

const FoodDisplay = ({ category }) => {

    const { food_list, searchQuery } = useContext(StoreContext)
    const query = searchQuery.trim().toLowerCase()

    const filteredFoods = food_list.filter(item => {
        const matchesCategory = query ? true : category === "All" || category === item.category
        const matchesSearch = !query ||
            item.name.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        return matchesCategory && matchesSearch
    })

    return (
        <div className='food-display' id='food-display'>
            <h2>{query ? `Search results for "${searchQuery.trim()}"` : "Top dishes near you"}</h2>
            <p className='food-display-subtitle'>Handpicked dishes made fresh and delivered straight to your door.</p>
            {filteredFoods.length === 0 ? (
                <p className='food-display-empty'>No dishes found. Try a different search.</p>
            ) : (
                <div className="food-display-list">
                    {filteredFoods.map((item) => (
                        <FoodItem key={item._id} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default FoodDisplay
