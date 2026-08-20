import jwt from 'jsonwebtoken';
import { connectDb } from '../db.js';
import { User } from '../models/User.js';

export function getJwtSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET is required in production.');
  }
  return 'dev-secret-change-me';
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ message: 'Authentication required.' });

    const payload = jwt.verify(token, getJwtSecret());
    await connectDb();
    const user = await User.findById(payload.id).select('-passwordHash');
    if (!user) return res.status(401).json({ message: 'Authentication required.' });

    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Authentication required.' });
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required.' });
  }
  next();
}
