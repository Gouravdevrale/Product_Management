import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../features/Auth/authSlice.js'

const Login = () => {

const{user, isLoading, isError, isSuccess, errorMessage} = useSelector(state => state.auth)  
const [formData, setFormData] = useState({
  email: '',
  password: '',
})
const {email,password} = formData;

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
  dispatch(loginUser(formData))
}

useEffect(()=>{
  if(isSuccess && user){
    navigate('/')
  }
  if(isError){
    console.log(errorMessage)
  }
},[user, isError, isSuccess, errorMessage, navigate])

return (
  <>
    <h1 className="text-2xl font-bold text-center mt-10 mb-5">Login</h1>
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow-md flex flex-col gap-4 mt-10">
      {isError && <div className="text-red-500 text-sm">{errorMessage}</div>}
      <input required name="email" value={email} onChange={handleChange} className="w-full p-2 border rounded" type="email" placeholder="Email" />
      <input required name="password" value={password} onChange={handleChange} className="w-full p-2 border rounded" type="password" placeholder="Password" />
      <button disabled={isLoading} className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:opacity-50" type="submit">
        {isLoading ? "Logging in..." : "Login"}
      </button>
    </form>
  </>
)
}

export default Login
