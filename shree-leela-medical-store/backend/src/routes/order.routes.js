import express from 'express';
import * as orderController from '../controllers/order.controller.js';
import { authenticateJWT, requireRole } from '../middleware/auth.middleware.js';
import { validateOrder, validateOrderStatus } from '../middleware/validation.middleware.js';

const router = express.Router();

// User routes
router.post('/', authenticateJWT, requireRole(['user', 'admin']), validateOrder, orderController.createOrder);
router.get('/', authenticateJWT, orderController.getOrders);
router.get('/:orderId', authenticateJWT, orderController.getOrderWithItems);
router.patch('/:orderId/status', authenticateJWT, requireRole(['admin']), validateOrderStatus, orderController.updateOrderStatus);

export default router;
