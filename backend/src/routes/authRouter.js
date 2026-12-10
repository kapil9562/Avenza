import express from "express";
import {googleLogin, emailLogin, emailSendOTP, verifyOTP, sendResetOTP, verifyResetOTP, resetPassword, refreshAccessToken, logout, getCurrentUser} from "../controllers/auth.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
import {
  loginLimiter,
  generalLimiter,
  speedLimiter
} from "../middleware/rateLimiter.js";

const authRouter = express.Router()

// Auth routes
authRouter.get('/google', speedLimiter, generalLimiter, googleLogin);

authRouter.post('/emaillogin', speedLimiter, loginLimiter, emailLogin);

authRouter.post('/sendotp', speedLimiter, generalLimiter, emailSendOTP);

authRouter.post('/verifyotp', speedLimiter, verifyOTP);

authRouter.post('/forgot-password', speedLimiter, generalLimiter, sendResetOTP);

authRouter.post('/verify-reset-otp', speedLimiter, verifyResetOTP);

authRouter.post('/reset-password', speedLimiter, resetPassword);

authRouter.post('/logout', verifyJWT, logout);

authRouter.post('/refresh', refreshAccessToken);

authRouter.get('/get-current-user', verifyJWT, getCurrentUser);

export {authRouter};