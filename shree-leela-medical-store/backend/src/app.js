import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import config from './constants/config.js';
import authRoutes from './routes/auth.routes.js';
import medicineRoutes from './routes/medicine.routes.js';
import companyRoutes from './routes/company.routes.js';
import employeeRoutes from './routes/employee.routes.js';
import billingRoutes from './routes/billing.routes.js';
import reportRoutes from './routes/report.routes.js';
import orderRoutes from './routes/order.routes.js';
import requestRoutes from './routes/request.routes.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();
dotenv.config();

// Security Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);


// API Routes
app.use('/api/auth', authRoutes);

app.use('/api/medicines', medicineRoutes);

app.use('/api/companies', companyRoutes);

app.use('/api/employees', employeeRoutes);

app.use('/api/billing', billingRoutes);

app.use('/api/reports', reportRoutes);

app.use('/api/orders', orderRoutes);

app.use('/api/requests', requestRoutes);


// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Error Handler (must be last)
app.use(errorHandler);

export default app;
