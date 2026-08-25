import React from 'react'
import './About.css'
import { assets, food_list } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate()

  return (
    <div className='about'>
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About Us</h1>
          <p>We are passionate about bringing delicious, freshly prepared food from the best kitchens straight to your doorstep. At Mealzy, every meal is crafted with the finest ingredients and delivered with care.</p>
          <button onClick={() => navigate("/")}>Explore Our Menu</button>
        </div>
        <img src={assets.header_img} alt="Food" />
      </div>

      <div className="about-stats">
        <div className="about-stat">
          <h2>32+</h2>
          <p>Delicious Dishes</p>
        </div>
        <div className="about-stat">
          <h2>8</h2>
          <p>Food Categories</p>
        </div>
        <div className="about-stat">
          <h2>10k+</h2>
          <p>Happy Customers</p>
        </div>
        <div className="about-stat">
          <h2>30 min</h2>
          <p>Average Delivery</p>
        </div>
      </div>

      <div className="about-section">
        <h2>Why Choose Us</h2>
        <div className="about-features">
          <div className="about-feature">
            <img src={food_list[0].image} alt="Fresh food" />
            <h3>Fresh Ingredients</h3>
            <p>Every dish is made with fresh, high-quality ingredients sourced from trusted suppliers.</p>
          </div>
          <div className="about-feature">
            <img src={food_list[4].image} alt="Fast delivery" />
            <h3>Fast Delivery</h3>
            <p>Hot and fresh meals delivered to your doorstep quickly and safely.</p>
          </div>
          <div className="about-feature">
            <img src={food_list[16].image} alt="Variety" />
            <h3>Wide Variety</h3>
            <p>From salads and sandwiches to cakes, pasta, and noodles — there is something for everyone.</p>
          </div>
        </div>
      </div>

      <div className="about-mission">
        <div>
          <h2>Our Mission</h2>
          <p>Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time. We believe great food brings people together, and we are committed to making it accessible, affordable, and enjoyable for everyone.</p>
          <button onClick={() => navigate("/cart")}>Go to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default About
