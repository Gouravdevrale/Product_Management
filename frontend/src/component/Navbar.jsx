import React from 'react'
import { useSelector } from 'react-redux';

const Navbar = () => {

  const{user}= useSelector(state => state.auth);
  return (
    <>
      <nav className='bg-gray-800 text-white p-4'>
        <div className='flex align-items-center justify-between'>
        <h1><a href='/' className='hover:text-gray-300'>Home</a></h1>
        <ul className='flex gap-4'>
          {!user ? (
            <li><a href='/login' className='hover:text-gray-300'>Login</a></li>
          ) : (
          <>
            <li><a href='/addProducts' className='hover:text-gray-300'>Add Product</a></li>
             <li><a href='/login' className='hover:text-gray-300'>Logout</a></li>
            </>
          )}
         
          
           
         
        </ul>
        </div>
      </nav>
    </>
  )
}

export default Navbar
