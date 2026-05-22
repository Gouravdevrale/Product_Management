import React from 'react'

const Register = () => {
  return (
    <>
      <h1 className="text-2xl font-bold text-center mt-10 mb-5">Register</h1>
      <form className="max-w-md mx-auto bg-white p-6 rounded shadow-md flex flex-col gap-4 mt-10">
        <input className="w-full p-2 border rounded" type="text" placeholder="Username" />
        <input className="w-full p-2 border rounded" type="email" placeholder="Email" />
        <input className="w-full p-2 border rounded" type="password" placeholder="Password" />
        <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600" type="submit">
          Register
        </button>
      </form>
    </>
  )
}

export default Register
