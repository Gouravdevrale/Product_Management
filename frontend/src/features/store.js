
import { configureStore } from '@reduxjs/toolkit'
import auth from './Auth/authSlice'
import products from './Product/productSlice'

const store = configureStore({
    reducer: {auth, products}
})
export default store;