import express from 'express';
import { confirm, login, me, register, resend, salesUsers } from '../controllers/authController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

export const authRoutes = express.Router();

authRoutes.post('/register', register);
authRoutes.post('/login', login);
authRoutes.get('/me', requireAuth, me);
authRoutes.get('/confirm', confirm);
authRoutes.post('/resend-confirmation', resend);
authRoutes.get('/sales-users', requireAuth, requireAdmin, salesUsers);
