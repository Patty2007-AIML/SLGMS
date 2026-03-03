import express from 'express';
import * as billingController from '../controllers/billing.controller.js';
import { authenticateJWT, requireRole } from '../middleware/auth.middleware.js';
import { validateBill } from '../middleware/validation.middleware.js';

const router = express.Router();

// Admin routes
router.post('/', authenticateJWT, requireRole(['admin']), validateBill, billingController.createBill);

// Public/admin routes
router.get('/:billId/details', authenticateJWT, billingController.getBillDetails);
router.get('/:billId', authenticateJWT, billingController.getBillWithDetails);

export default router;
