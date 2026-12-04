import express from 'express';
import authUser from '../middleware/authUser.js';
import authSeller from '../middleware/authSeller.js';

import {
  getAllOrders,
  getUserOrders,
  placeOrderCOD,
  updateOrderStatus
} from '../controllers/orderController.js';

const orderRouter = express.Router();

orderRouter.post('/cod', authUser, placeOrderCOD);
orderRouter.get('/user', authUser, getUserOrders);
orderRouter.get('/seller', authSeller, getAllOrders);

// Update order status (seller only)
orderRouter.patch('/status', authSeller, updateOrderStatus);

export default orderRouter;