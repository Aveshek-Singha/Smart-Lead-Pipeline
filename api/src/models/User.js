import mongoose from 'mongoose';
import { ROLES } from '../constants.js';
import { normalizeEmail } from '../utils/validators.js';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      set: normalizeEmail
    },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ROLES, default: 'sales' },
    emailConfirmed: { type: Boolean, default: false },
    emailConfirmationToken: { type: String },
    emailConfirmationExpiresAt: { type: Date }
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model('User', userSchema);
