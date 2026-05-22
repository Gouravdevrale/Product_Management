import Product from "../models/productSchema.model.js";

export const createProduct = async (req, res) =>{
    const {name, price, category, inStock} = req.body;
    if(!name || !price || !category){
        return res.status(400).json({message:"Please fill all the fields"})
    }
    const product = await Product.create({
        name,
        price,
        category,
        inStock
    })
    if(product){
        return res.status(201).json(product)
    }else{
        return res.status(400).json({message:"Invalid product data"})
    }
}

export const getSingleProduct = async (req, res) =>{
    const product = await Product.findById(req.params.id);
    if(product){
        res.json(product)
    }else{
        res.status(404).json({message:"Product not found"})
    }
}

export const getAllProducts = async (req, res) =>{
    const products = await Product.find({});
    res.json(products)
}

export const updateProduct = async (req, res) =>{
    const {name, price, category, inStock} = req.body;
    const product = await Product.findById(req.params.id);
    if(product){
        const updatedProduct = await Product.findByIdAndUpdate({_id: req.params.id},req.body, {new:true})
        res.json(updatedProduct)
    }else{
        res.status(404).json({message:"Product not found"})
    }
}

export const deleteProduct = async(req, res) =>{
    const product = await Product.findById(req.params.id);
    if(product){
        await Product.findByIdAndDelete(req.params.id);
        res.json({message:"Product deleted successfully"})
    }else{
        res.status(404).json({message:"Product not found"})
    }
}