import React from 'react'
import { Link } from 'react-router-dom'
import basket from '../../assets/images/yellow-shopping-cart-icon-lg.png'

export const Navbar = () => {
  return (
    <>
<nav  className="navbar bg-dark border-bottom border-body w-100  position-fixed top-0 z-3 " data-bs-theme="dark">
  <div className="container-fluid ">
    
    <Link className="navbar-brand fs-1 d-flex gap-2" to='/' >
    <img src={basket} alt='logo' width='50px'/>
   Tevola/Market
    </Link>
  <ul className="nav m-auto ">
  <li className="nav-item">
    <Link className="nav-link active text-warning-emphasis fs-5 link-light" aria-current="page"  to='/'>Home</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link text-warning-emphasis fs-5 link-light"  to='/cartpage'>Cart</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link text-warning-emphasis fs-5 link-light"  to='/products'>Products</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link text-warning-emphasis fs-5 link-light"  to='/categories'>Categories</Link>
  </li><li className="nav-item">
    <Link className="nav-link text-warning-emphasis fs-5 link-light"  to='/brands'>Brands</Link>
  </li>
</ul>
  <ul className="nav grid gap-4 ">
  <li className="nav-item">
    <Link className="nav-link active text-warning-emphasis fs-5 bg-light rounded link-secondary
 " aria-current="page"  to='/login'>Login</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link active text-warning-emphasis fs-5 bg-light rounded link-secondary
 " aria-current="page"  to='/register'>Register</Link>
  </li>


  
</ul>
  </div>

</nav></>
  )
}
