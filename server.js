import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { connectToMongoDB, isConnected } from "./config/db.js";
import productRoutes from "./routes/product.route.js";
dotenv.config();
app.use(cors());

const app = express();
app.use(express.json());

const __dirname = path.resolve();
app.use((req, res, next) => {
    if (!isConnected) {
        connectToMongoDB();
    }
    next();
});
app.use("/products", productRoutes);

// app.listen(PORT, () => {
//     console.log("Server is running on port: " + PORT);
// });

export default app;