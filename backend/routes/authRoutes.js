import express from "express";
import { getCurrentUser, googleLogin, loginUser, logoutUser, registerUser } from "../controller/authController.js";
import isAuth from "../middleware/isAuth.js";
import { loginLimiter, registrationLimiter } from "../middleware/rateLimiters.js";

const authRoutes = express.Router();

authRoutes.post("/registration", registrationLimiter, registerUser);
authRoutes.post("/login", loginLimiter, loginUser);
authRoutes.post("/google", loginLimiter, googleLogin);
authRoutes.post("/logout", logoutUser);
authRoutes.get("/me", isAuth, getCurrentUser);

export default authRoutes;
