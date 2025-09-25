import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from '../img/Logo/Logo.png'
const Xeader = () => {
  return (
    <header className='sticky top-0 overflow-hidden border-b rounded-b-md bg-black/95'>
      <div className="w-full max-w-7xl mx-auto px-5 pt-2 pb-3  flex items-center justify-between ">
        <section>
          <Link to='/' className='flex items-center'>
            <img className='w-9 h-9' src={Logo} alt={Logo} />
            <div className="flex flex-col items-center">
              <span className='text-lg font-semibold text-blue-500'>IELTS</span>
            </div>
          </Link>
        </section>
        <section>

        </section>
        <section className='flex items-center gap-x-5'>
          <NavLink to="/" className='border px-4 py-1 rounded-lg font-semibold hover:bg-blue-600 hover:border-blue-600/50 hover:transition-all hover:duration-200'>
            <span>
              Login
            </span>
          </NavLink>
          <NavLink to="/" className='border px-4 py-1 rounded-lg font-semibold hover:bg-blue-600 hover:border-blue-600/50 hover:transition-all hover:duration-200'>
            <span>
              Sign in
            </span>
          </NavLink>
        </section>
        
      </div>
    </header>
  )
}

export default Xeader