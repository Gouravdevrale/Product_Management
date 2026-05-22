import 'dotenv/config';
import express, { urlencoded } from 'express';
import cors from 'cors';
import connectDB from './config/dbconfig.js';
import authrouter from "./routes/Auth.router.js";
import productrouter from "./routes/Product.route.js";
const app = express(); 

const PORT = process.env.PORT || 8080;

connectDB();

app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(cors());

app.use("/api/auth", authrouter);
app.use("/api/products", productrouter);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

