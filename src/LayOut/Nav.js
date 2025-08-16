import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <nav className="navbar navbar-expand-lg xx">
  <div className="container-fluid">
    <Link className="navbar-brand" to="#">LOGO</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav">
      <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/Shop">Shop</Link>
        <Link className="nav-link" to="/About">About</Link>
        <Link className="nav-link" to="/Contact">Contact</Link>
      </div>
      <div id='icon'>
      <Link to="/LoginRegister">
      <i class="fa-regular fa-user"  style={{ color: "black" }}></i>
      </Link>

      <Link to="/shop">
      <i class="fa-solid fa-magnifying-glass"  style={{ color: "black" }} ></i>
      </Link>

      <Link to="/components/ProductDetail/ProductDetail">
      <i class="fa-regular fa-heart"  style={{ color: "black" }}></i>
      </Link>

      <Link to="/components/Cart">
      <i class="fa-solid fa-cart-shopping"  style={{ color: "black" }}></i>
      </Link>


       
    
      </div>
    </div>
  </div>
</nav>
  )
}

export default Nav