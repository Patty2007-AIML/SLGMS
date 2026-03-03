import express from 'express';
import * as companyController from '../controllers/company.controller.js';
import { authenticateJWT, requireRole } from '../middleware/auth.middleware.js';
import { validateCompany } from '../middleware/validation.middleware.js';

const router = express.Router();

// Admin routes
router.post('/', authenticateJWT, requireRole(['admin']), validateCompany, companyController.addCompany);
router.put('/:id', authenticateJWT, requireRole(['admin']), validateCompany, companyController.updateCompany);
router.delete('/:id', authenticateJWT, requireRole(['admin']), companyController.deleteCompany);

// Public/admin routes
router.get('/', authenticateJWT, companyController.getCompanies);

export default router;
