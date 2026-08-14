import React, { useContext, useState } from 'react'
import './navbar.css'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContextObj'

const Navbar = () => {
    const [menu, setMenu] = useState("home")
    const [showSearch, setShowSearch] = useState(false)
    const navigate = useNavigate()
    const { getTotalCartAmount, user, logout, setShowLogin, searchQuery, setSearchQuery } = useContext(StoreContext)

    const scrollToSection = (sectionId) => {
        setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
        }, 100)
    }

    const handleMenuClick = (item) => {
        setMenu(item)
        if (item === "home") {
            navigate("/")
            window.scrollTo({ top: 0, behavior: "smooth" })
        } else if (item === "menu") {
            navigate("/")
            scrollToSection("explore-menu")
        } else if (item === "about") {
            navigate("/about")
            window.scrollTo({ top: 0, behavior: "smooth" })
        } else {
            navigate("/")
            scrollToSection("footer")
        }
    }

    const handleLogout = () => {
        logout()
        navigate("/")
    }

    const toggleSearch = () => {
        if (showSearch) {
            setSearchQuery("")
        }
        setShowSearch(prev => !prev)
    }

    const handleSearchChange = (event) => {
        setSearchQuery(event.target.value)
        if (window.location.pathname !== "/") {
            navigate("/")
        }
    }

    const handleSearchKeyDown = (event) => {
        if (event.key === "Enter") {
            if (window.location.pathname !== "/") {
                navigate("/")
            }
            scrollToSection("food-display")
        } else if (event.key === "Escape") {
            setSearchQuery("")
            setShowSearch(false)
        }
    }

    return (
        <div className='navbar'>
            <div className='logo' onClick={() => handleMenuClick("home")}>Mealzy</div>
            <ul className="navbar-menu">
                <li onClick={() => handleMenuClick("home")} className={menu === "home" ? "active" : ""}>home</li>
                <li onClick={() => handleMenuClick("menu")} className={menu === "menu" ? "active" : ""}>menu</li>
                <li onClick={() => handleMenuClick("about")} className={menu === "about" ? "active" : ""}>about</li>
                <li onClick={() => handleMenuClick("contactus")} className={menu === "contactus" ? "active" : ""}>contact us</li>
            </ul>
            <div className="navbar-right">
                <div className="navbar-search">
                    <img src={assets.search_icon} alt="Search" className="navbar-search-toggle" onClick={toggleSearch} />
                    {showSearch && (
                        <div className="navbar-search-box">
                            <input
                                type="text"
                                autoFocus
                                placeholder="Search dishes..."
                                value={searchQuery}
                                onChange={handleSearchChange}
                                onKeyDown={handleSearchKeyDown}
                            />
                            {searchQuery && (
                                <img src={assets.cross_icon} alt="Clear search" onClick={() => setSearchQuery("")} />
                            )}
                        </div>
                    )}
                </div>
                <div className="navbar-search-icon" onClick={() => navigate("/cart")}>
                    <img src={assets.basket_icon} alt="Cart" />
                    <div className={getTotalCartAmount() > 0 ? "dot" : ""}></div>
                </div>
                {user
                    ? <>
                        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
                        <button onClick={handleLogout}>Logout</button>
                      </>
                    : <button onClick={() => setShowLogin(true)}>Sign in</button>
                }
            </div>
        </div>
    )
}

export default Navbar
