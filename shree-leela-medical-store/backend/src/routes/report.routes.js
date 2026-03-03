import express from 'express';
import * as reportController from '../controllers/report.controller.js';
import { authenticateJWT, requireRole } from '../middleware/auth.middleware.js';

const router = express.Router();

// Admin only: sales report, revenue analytics, medicine-wise report
router.get('/sales', authenticateJWT, requireRole(['admin']), reportController.getSalesReport);

export default router;
