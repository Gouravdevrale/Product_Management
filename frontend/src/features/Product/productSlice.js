import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const productSlice = createSlice({
    name: "products",
    initialState: {
        items: [],
        isLoading: false,
        isSuccess: false,
        isError: false,
        errorMessage: ""
    },
    reducers: {},
    extraReducers: builder => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.isLoading = true;
            state.isSuccess = false;
            state.isError = false;
            state.errorMessage = "";
        })
        .addCase(fetchProducts.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.items = action.payload;
            state.isError = false;
        })
        .addCase(fetchProducts.rejected, (state, action) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = true;
            state.errorMessage = action.payload || "Failed to fetch products";
            })
            .addCase(createProduct.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(createProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.items.push(action.payload);
                state.isError = false;
            })
            .addCase(createProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.errorMessage = action.payload || "Failed to create product";
            })
            .addCase(deleteProduct.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.items = state.items.filter(item => item._id !== action.payload);
                state.isError = false;
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.errorMessage = action.payload || "Failed to delete product";

        }
    )
    }
}
)
export default productSlice.reducer;

 export const fetchProducts = createAsyncThunk("products/fetchProducts", async (_, thunkAPI) => {
    try {
        const response = await axios.get("http://localhost:5000/api/products/products")
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
})

export const createProduct = createAsyncThunk("products/createProduct", async (formData, thunkAPI) => {
    try {
        const token = JSON.parse(localStorage.getItem("user"))?.token;
        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
        const response = await axios.post("http://localhost:5000/api/products/product", formData, config)
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to create product");
    }
})

export const deleteProduct = createAsyncThunk("products/deleteProduct", async (id, thunkAPI) => {
    try {
        const token = JSON.parse(localStorage.getItem("user"))?.token;
        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
        await axios.delete(`http://localhost:5000/api/products/product/${id}`, config)
        return id;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to delete product");
    }
})