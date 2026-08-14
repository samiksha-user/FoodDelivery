import React, { useContext, useState } from 'react'
import './Login.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContextObj'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const { setShowLogin, login } = useContext(StoreContext)
  const navigate = useNavigate()

  const [currState, setCurrState] = useState("Login")
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" })
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  const onChangeHandler = (event) => {
    const { name, value } = event.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const switchState = (state) => {
    setError("")
    setMessage("")
    setFormData({ name: "", email: "", password: "", confirmPassword: "" })
    setCurrState(state)
  }

  const onSubmitHandler = (event) => {
    event.preventDefault()
    setError("")
    setMessage("")

    if (currState === "Sign Up") {
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match")
        return
      }
      setFormData({ name: "", email: "", password: "", confirmPassword: "" })
      setCurrState("Login")
      setMessage("Account created successfully. Please login to continue.")
      return
    }

    const userName = formData.name.trim() || formData.email.split("@")[0]
    login({ name: userName, email: formData.email })
    setShowLogin(false)
    navigate("/dashboard")
  }

  return (
    <div className='login-popup' onClick={() => setShowLogin(false)}>
      <form className="login-popup-container" onClick={(event) => event.stopPropagation()} onSubmit={onSubmitHandler}>
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img src={assets.cross_icon} alt="Close" onClick={() => setShowLogin(false)} />
        </div>
        <div className="login-popup-inputs">
          {currState === "Login" ? null : (
            <input type="text" name="name" value={formData.name} onChange={onChangeHandler} placeholder='Your name' required />
          )}
          <input type="email" name="email" value={formData.email} onChange={onChangeHandler} placeholder='Your email' required />
          <input type="password" name="password" value={formData.password} onChange={onChangeHandler} placeholder='Password' required />
          {currState === "Login" ? null : (
            <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={onChangeHandler} placeholder='Confirm password' required />
          )}
        </div>
        {error && <p className="login-popup-error">{error}</p>}
        {message && <p className="login-popup-message">{message}</p>}
        <button type="submit">{currState === "Sign Up" ? "Create account" : "Login"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>
        {currState === "Login" ? (
          <p>Create a new account? <span onClick={() => switchState("Sign Up")}>Click here</span></p>
        ) : (
          <p>Already have an account? <span onClick={() => switchState("Login")}>Login here</span></p>
        )}
      </form>
    </div>
  )
}

export default Login
