import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { connectToMongoDB, isConnected } from "./config/db.js";
import productRoutes from "./routes/product.route.js";
dotenv.config();


const app = express();

app.use(express.json());
app.use(cors());

const __dirname = path.resolve();

app.use(async (req, res, next) => {  // ← Make middleware async
    if (!isConnected) {
        await connectToMongoDB();  // ← NOW we wait for the Promise!
    }
    next();  // Only runs after connection completes
});

app.use("/products", productRoutes);


export default app;