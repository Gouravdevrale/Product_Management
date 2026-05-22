import mongoose from "mongoose";

const connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB Connected Successfull")
    } catch (error) {
        console.log("Error in connecting to database", error);
    }
}
export default connectDB;