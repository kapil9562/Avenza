import express from "express";
import { toggleFav, getFavItems, clearFav } from "../controllers/favorite.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { favWriteLimiter, favReadLimiter, speedLimiter2 } from "../middleware/rateLimiter.js";

const FavItemsRouter = express.Router()

FavItemsRouter.post('/toggle', verifyJWT, speedLimiter2, favWriteLimiter, toggleFav);

FavItemsRouter.get('/getItems', verifyJWT, speedLimiter2, favReadLimiter, getFavItems);

FavItemsRouter.post('/clearall', verifyJWT, speedLimiter2, favWriteLimiter, clearFav);

export {FavItemsRouter}