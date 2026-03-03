import express from 'express';
import * as employeeController from '../controllers/employee.controller.js';
import { authenticateJWT, requireRole } from '../middleware/auth.middleware.js';
import { validateEmployee, validateSalary } from '../middleware/validation.middleware.js';

const router = express.Router();

// Admin routes
router.post('/', authenticateJWT, requireRole(['admin']), validateEmployee, employeeController.addEmployee);
router.put('/:id', authenticateJWT, requireRole(['admin']), validateEmployee, employeeController.updateEmployee);
router.delete('/:id', authenticateJWT, requireRole(['admin']), employeeController.deleteEmployee);
router.post('/salary', authenticateJWT, requireRole(['admin']), validateSalary, employeeController.addSalary);

// Public/admin routes
router.get('/', authenticateJWT, employeeController.getEmployees);
router.get('/:employeeId/salaries', authenticateJWT, requireRole(['admin']), employeeController.getSalaries);

export default router;
