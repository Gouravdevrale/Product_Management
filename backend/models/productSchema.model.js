import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, "Please enter product name"]
    },
    price:{
        type:Number,
        min:[0, "Please enter a positive product price"],
        required:[true, "Please enter product price"]
    },
    category:{          
        type:String,
        required:[true, "Please enter product category"]
    },
 
    inStock:{
        type:Boolean,
        required:[true, "Please specify stock availability"],
        default: true
    },
    // image:{
    //     type:String,
    //     required:[true, "Please upload a product image"]
    // }

},{timestamps:true})
const Product = mongoose.model("Product",productSchema)
export default Product;