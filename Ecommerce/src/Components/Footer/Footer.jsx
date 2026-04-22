import React from 'react'
import basket from '../../assets/images/yellow-shopping-cart-icon-lg.png'
import { Link } from 'react-router'
export const Footer = () => {
  return (
    <>

<footer className="bg-neutral-primary-soft rounded-base shadow-xs border border-default rounded-t-lg bg-black ">
    <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8 ">
        <div className="sm:flex sm:items-center sm:justify-between">
            <Link to='/' className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse text-decoration-none ">
                <img src={basket} className="h-7" alt="tevola-logo" />
                <span className="text-heading self-center text-2xl font-semibold whitespace-nowrap text-white">Tevola</span>
            </Link>
            <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0 
">
                <li>
                    <Link to='' className="hover:underline me-4 md:me-6 text-decoration-none text-white
">About</Link>
                </li>
                <li>
                    <Link to='' className="hover:underline me-4 md:me-6 text-decoration-none text-white
">Privacy Policy</Link>
                </li>
                <li>
                    <Link to='' className="hover:underline me-4 md:me-6 text-decoration-none text-white
">Licensing</Link>
                </li>
                <li>
                    <Link to='' className="hover:underline text-decoration-none text-white
">Contact</Link>
                </li>
            </ul>
        </div>
        <hr className="my-6 border-default sm:mx-auto lg:my-8" />
        <span className="block text-sm  sm:text-center text-white">© 2023 <Link to="/" className="hover:underline text-decoration-none text-warning
">Tevola™</Link>. All Rights Reserved.</span>
    </div>
</footer>

</>
  )
}
