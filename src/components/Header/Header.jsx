import React from 'react'
import './Header.css'
import hero_banner from '../../assets/hero_banner.png'

const Header = () => {
  const scrollToMenu = () => {
    document.getElementById('explore-menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className='header' style={{ backgroundImage: `url(${hero_banner})` }}>
      <button
        type='button'
        className='header-order-btn'
        onClick={scrollToMenu}
        aria-label='Order Now - explore our menu'
      >
        Order Now
      </button>
    </div>
  )
}

export default Header
