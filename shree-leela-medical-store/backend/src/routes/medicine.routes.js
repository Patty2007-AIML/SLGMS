import express from 'express';
import * as medicineController from '../controllers/medicine.controller.js';
import { authenticateJWT, requireRole } from '../middleware/auth.middleware.js';
import { validateMedicine } from '../middleware/validation.middleware.js';

const router = express.Router();

// Admin routes
router.post('/', authenticateJWT, requireRole(['admin']), validateMedicine, medicineController.addMedicine);
router.put('/:id', authenticateJWT, requireRole(['admin']), validateMedicine, medicineController.updateMedicine);
router.delete('/:id', authenticateJWT, requireRole(['admin']), medicineController.deleteMedicine);

// Public/admin routes
router.get('/', authenticateJWT, medicineController.getMedicines);
router.get('/low-stock', authenticateJWT, requireRole(['admin']), medicineController.getLowStockMedicines);
router.get('/expiring', authenticateJWT, requireRole(['admin']), medicineController.getExpiringMedicines);

export default router;
