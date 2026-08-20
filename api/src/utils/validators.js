import { SOURCES, STAGES } from '../constants.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function isValidEmail(email) {
  return emailPattern.test(normalizeEmail(email));
}

export function validateLeadInput(input) {
  const errors = [];
  const value = Number(input?.estimatedDealValue);

  if (!input?.name?.trim()) errors.push('Name is required.');
  if (!isValidEmail(input?.email)) errors.push('Valid email is required.');
  if (!input?.phone?.trim()) errors.push('Phone is required.');
  if (!SOURCES.includes(input?.source)) {
    errors.push('Source must be Website, Facebook, Phone, or Other.');
  }
  if (!STAGES.includes(input?.stage)) {
    errors.push('Stage must be New, Qualified, Proposal, Won, or Lost.');
  }
  if (!Number.isFinite(value) || value < 0) {
    errors.push('Estimated deal value must be zero or more.');
  }

  return { valid: errors.length === 0, errors };
}
