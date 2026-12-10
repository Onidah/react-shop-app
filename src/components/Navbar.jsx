import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
    const links=[
        {label:"Home",to:"/"},
        {label:"Products",to:"/products"},
        {label:"Login",to:"/login"},
        {label:"Register",to:"/register"},
        {label:"Cart",to:"/cart"},
    ]
  return (
    <header className='border-b border-slate-200 bg-white'>
        <nav className='mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:item-center sm:justify-between'  >
            <Link to="/" className='text-xl font-bold text-slate-900'>My shop</Link>
            <ul className='flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium'>
                {
                    links.map((link)=>(
                        <li key={link.to}>
                            <NavLink to={link.to} end>
                                {link.label}
                            </NavLink>
                        </li>
                    ))
                }
            </ul>
            
        </nav>
    </header>
  )
}

export default Navbar