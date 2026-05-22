import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
// import { loginUser } from '../features/Auth/authSlice.js'
import { createProduct } from '../features/Product/productSlice.js'

const AddProducts = () => {

const{user, isLoading, isError, isSuccess, errorMessage} = useSelector(state => state.auth)  
const [formData, setFormData] = useState({
  name: '',
  price: '',
  category: '',
})
const {name, price, category} = formData;

const dispatch = useDispatch();
const navigate = useNavigate();

const handleChange = (e) =>{
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  })
}

const handleSubmit = (e) =>{
  e.preventDefault();
  dispatch(createProduct(formData))
 setFormData({ 
  name: '',
  price: '',
  category: '',
})
navigate('/')
}

useEffect(()=>{
  if(!user){
    navigate('/login')
  }
},[user, navigate])

useEffect(()=>{
  if(isSuccess){
    navigate('/')
  }
  if(isError){
    console.log(errorMessage)
  }
},[isError, isSuccess, errorMessage, navigate])

return (
  <>
    <h1 className="text-2xl font-bold text-center mt-10 mb-5">Add Product</h1>
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow-md flex flex-col gap-4 mt-10">
      {isError && <div className="text-red-500 text-sm">{errorMessage}</div>}
      <input required name="name" value={name} onChange={handleChange} className="w-full p-2 border rounded" type="text" placeholder="Product Name" />
      <input required name="price" value={price} onChange={handleChange} className="w-full p-2 border rounded" type="number" placeholder="Product Price" />
      <input required name="category" value={category} onChange={handleChange} className="w-full p-2 border rounded" type="text" placeholder="Product Category" />

      
      <button disabled={isLoading} className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:opacity-50" type="submit">
        {isLoading ? "Adding Product..." : "ADD Product"}
      </button>
    </form>
  </>
)
}

export default AddProducts
