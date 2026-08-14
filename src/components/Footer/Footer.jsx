import React, { useContext } from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContextObj'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()
  const { user, setShowLogin } = useContext(StoreContext)

  return (
    <div>
      <div className="app-download" id="app-download">
        <p>For Better Experience Download <br /> Mealzy App</p>
        <div className="app-download-platforms">
          <a href="https://play.google.com" target="_blank" rel="noreferrer"><img src={assets.play_store} alt="Play Store" /></a>
          <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer"><img src={assets.app_store} alt="App Store" /></a>
        </div>
      </div>
      <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
          <div className='footer-logo'>Mealzy</div>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione reiciendis placeat, porro necessitatibus nihil, id neque, impedit dignissimos cumque debitis nostrum hic. Eius, ullam!</p>
          <div className="footer-social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><img src={assets.facebook_icon} alt="Facebook" /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><img src={assets.twitter_icon} alt="Twitter" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><img src={assets.linkedin_icon} alt="LinkedIn" /></a>
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li onClick={() => navigate("/")}>Home</li>
            <li onClick={() => navigate("/about")}>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+1-212-456-7890</li>
            <li>contact@mealzy.com</li>
          </ul>
          {user
            ? null
            : <button className='footer-signin' onClick={() => setShowLogin(true)}>Sign in</button>
          }
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright 2026 @ Mealzy.com - All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
