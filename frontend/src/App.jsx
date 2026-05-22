import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from '../src/component/Navbar'
import Login from '../src/pages/Login'
import Register from '../src/pages/Register'
import Home from '../src/pages/Home'
import AddProducts from '../src/pages/AddProducts'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/addProducts' element={<AddProducts />} />
          <Route path='/' element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
