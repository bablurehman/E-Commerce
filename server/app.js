import express from 'express';
import 'dotenv/config';
import bodyparser from 'body-parser';
import cors from 'cors';
import path from 'path';

import connectDB from './config/mongodb.js'
import cartRoutes from './routes/cartRoutes.js';
import productRoutes from './routes/productRoutes.js';

const app = express();

// DB Connect
await connectDB();  

// Middleware
app.use(cors());
app.use(bodyparser.json());
app.use(express.json());

const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); 

// API Routes
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

app.get('/', (req, res) => {
    res.send('Server is working!');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
