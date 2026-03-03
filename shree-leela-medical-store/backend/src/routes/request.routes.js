import express from 'express';
import * as requestController from '../controllers/request.controller.js';
import { authenticateJWT, requireRole } from '../middleware/auth.middleware.js';
import { validateCustomerRequest, validateRequestStatus } from '../middleware/validation.middleware.js';

const router = express.Router();

// User routes
router.post('/', authenticateJWT, requireRole(['user', 'admin']), validateCustomerRequest, requestController.createCustomerRequest);
router.get('/', authenticateJWT, requestController.getCustomerRequests);

// Admin routes
router.get('/all', authenticateJWT, requireRole(['admin']), requestController.getAllRequests);
router.patch('/:requestId/status', authenticateJWT, requireRole(['admin']), validateRequestStatus, requestController.updateRequestStatus);

export default router;
