import connectDB from './src/db/db.js';
import express from "express";
import dotenv from "dotenv"
import cors from 'cors'
import { authRouter } from './src/routes/authRouter.js';
import { productRouter } from './src/routes/productRouter.js';
import { cartRouter } from './src/routes/cartRouter.js';
import { FavItemsRouter } from './src/routes/FavItemsRouter.js';
import { orderRouter } from './src/routes/orderRouter.js';
import cookieParser from "cookie-parser";

dotenv.config()
const app = express();
app.use(express.json())
app.use(cookieParser());

const PORT = process.env.PORT || 8000

const allowedOrigins = [
  "https://myavenza.onrender.com",
  "https://myavenza-admin.onrender.com",
];

if (process.env.NODE_ENV !== "production") {
  allowedOrigins.push("http://localhost:5173");
}

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    const allowed = allowedOrigins.some(o =>
      origin.includes(o)
    );

    if (allowed) return callback(null, true);

    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true
}));

app.get('/', (req, res) => {
  res.send("Hello from Avenza server 👋")
})

app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/favorite', FavItemsRouter);
app.use('/api/orders', orderRouter);

app.get("/healthz", (req, res) => {
  res.json({
    status: "ok"
  });
});

connectDB()
  .then(() => {
    app.listen(PORT || 8000, () => {
      console.log(`server is running on port : ${PORT}`)
    })
  })
  .catch((err) => {
    console.log("MONGO db connection failed !!!", err);
  })