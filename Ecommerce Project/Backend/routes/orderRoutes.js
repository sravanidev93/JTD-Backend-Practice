
import express from "express";
import { placeOrder,updateOrder,getUserOrders } from "../controllers/orderController";
import { authenticateToken,authenticateUser } from "../middleware/authMiddleware.js";

const router=express.Router();
router.post('/place',placeOrder);
router.update('/status',authenticateToken,authenticateUser,updateOrder);
router.get('/orders',getUserOrders);

export default router;