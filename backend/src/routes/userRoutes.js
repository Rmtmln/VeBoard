import express from "express";
import { registerController, loginController, getMeController } from "../controllers/userController.js";
import ratelimiter from "../middleware/ratelimiter.js";
import protect from "../middleware/authmidleware.js";
const router = express.Router();

router.post('/register', ratelimiter, registerController);
router.post('/login', ratelimiter, loginController);
router.get('/me', protect, ratelimiter, getMeController);


export default router;