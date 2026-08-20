import mongoose from 'mongoose';
import { SOURCES, STAGES, SCORES } from '../constants.js';
import { normalizeEmail } from '../utils/validators.js';

const leadSchema = new mongoose.Schema(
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
    phone: { type: String, required: true, trim: true },
    source: { type: String, enum: SOURCES, required: true },
    estimatedDealValue: { type: Number, min: 0, required: true },
    stage: { type: String, enum: STAGES, default: 'New' },
    leadScore: { type: String, enum: SCORES, default: 'Cold' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

export const Lead = mongoose.models.Lead || mongoose.model('Lead', leadSchema);
