import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteProduct, fetchProducts } from '../features/Product/productSlice.js'

const Home = () => {
   const{items, isLoading, isError, errorMessage, isSuccess} = useSelector(state => state.products); 
   const {user} = useSelector(state => state.auth);

    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts())
    }, [])

  return (
    <>
      <h1 className="text-2xl font-bold text-center mt-10 mb-5">ALL Products</h1>
      {
        items.map((product)=>{
         return(
            <div key={product._id} className="max-w-md mx-auto flex flex-col gap-4 mt-10">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded shadow-md">
                <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                <p className="text-gray-600 mb-4">Category: {product.category}</p>
                <p className="text-gray-800 font-bold mb-4">{product.price.toFixed(2)}</p>
                <p className="text-gray-500 font-semibold">In Stock</p>
                {user && (
                    <>
                        <button  className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 mt-4"><a href={`/edit/${product._id}`} className="hover:text-gray-300">Edit</a></button>
                        <button onClick={()=>{dispatch(deleteProduct(product._id))}} className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 mt-4 ml-2">Delete</button>
                    </>
                )}
            </div>

            </div>
                </div>
                
         )
        }
            )
      }
        
                
    </>
  )
}

export default Home
