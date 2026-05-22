import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const existingUser = JSON.parse(localStorage.getItem("user")) 

export const loginUser = createAsyncThunk("auth/loginUser", async (formData, thunkAPI) =>{
    try{
        const response = await axios.post("http://localhost:5000/api/auth/login", formData)
        localStorage.setItem("user", JSON.stringify(response.data))
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
})

export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
    localStorage.removeItem("user");
    return null;
})

const authSlice = createSlice({
    name:"auth",
    initialState:{
        user:existingUser || null,
        isLoading:false,
        isSuccess:false,
        isError:false,
        errorMessage:""
},
reducers:{},
extraReducers: builder => {
 builder.addCase(loginUser.pending, (state)=>{
    state.isLoading = true;
    state.isSuccess = false;
    state.isError = false;
    state.errorMessage = "";
    })
    .addCase(loginUser.fulfilled, (state, action)=>{
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload;
        state.isError = false;
        state.errorMessage = "";
    })
    .addCase(logoutUser.fulfilled, (state, action)=>{
        state.user = null;
    })
    .addCase(loginUser.rejected, (state, action)=>{
        state.isLoading = false;
        state.isSuccess = false;
        state.user = null;
        state.isError = true;
        state.errorMessage = action.payload || "Login failed";
    }
    )}
})

export default authSlice.reducer;
