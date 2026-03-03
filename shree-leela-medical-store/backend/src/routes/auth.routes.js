import express from 'express';
import * as authController from '../controllers/auth.controller.js';
import { validateLogin, validateRegister } from '../middleware/validation.middleware.js';

const router = express.Router();

router.post('/admin/login', validateLogin, authController.adminLogin);
router.post('/login', validateLogin, authController.userLogin);
router.post('/register', validateRegister, authController.registerUser);

export default router;
