import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { connectDb } from '../db.js';
import { getJwtSecret } from '../middleware/auth.js';
import { isValidEmail, normalizeEmail } from '../utils/validators.js';
import { sendConfirmationEmail } from './emailService.js';

function createConfirmationToken() {
  return crypto.randomBytes(32).toString('hex');
}

function tokenExpiresAt() {
  return new Date(Date.now() + 24 * 60 * 60 * 1000);
}

function signUser(user) {
  return jwt.sign({ id: user._id, role: user.role }, getJwtSecret(), { expiresIn: '7d' });
}

export function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    emailConfirmed: user.emailConfirmed
  };
}

export async function registerUser(input) {
  await connectDb();
  const name = input.name?.trim();
  const email = normalizeEmail(input.email);

  if (!name) throw Object.assign(new Error('Name is required.'), { status: 400 });
  if (!isValidEmail(email)) throw Object.assign(new Error('Valid email is required.'), { status: 400 });
  if (!input.password || input.password.length < 6) {
    throw Object.assign(new Error('Password must be at least 6 characters.'), { status: 400 });
  }

  const existing = await User.findOne({ email });
  if (existing) throw Object.assign(new Error('Email is already registered.'), { status: 409 });

  const token = createConfirmationToken();
  const user = await User.create({
    name,
    email,
    passwordHash: await bcrypt.hash(input.password, 10),
    role: 'sales',
    emailConfirmed: false,
    emailConfirmationToken: token,
    emailConfirmationExpiresAt: tokenExpiresAt()
  });

  const emailResult = await sendConfirmationEmail(user, token).catch(() => ({
    sent: false,
    url: null
  }));

  return { user: publicUser(user), emailSent: emailResult.sent, confirmationUrl: emailResult.url };
}

export async function loginUser(input) {
  await connectDb();
  const user = await User.findOne({ email: normalizeEmail(input.email) });
  if (!user) throw Object.assign(new Error('Invalid email or password.'), { status: 401 });

  const passwordOk = await bcrypt.compare(input.password || '', user.passwordHash);
  if (!passwordOk) throw Object.assign(new Error('Invalid email or password.'), { status: 401 });
  if (!user.emailConfirmed) {
    throw Object.assign(new Error('Please confirm your email before logging in.'), { status: 403 });
  }

  return { token: signUser(user), user: publicUser(user) };
}

export async function confirmEmail(token) {
  await connectDb();
  const user = await User.findOne({
    emailConfirmationToken: token,
    emailConfirmationExpiresAt: { $gt: new Date() }
  });

  if (!user) throw Object.assign(new Error('Confirmation link is invalid or expired.'), { status: 400 });

  user.emailConfirmed = true;
  user.emailConfirmationToken = undefined;
  user.emailConfirmationExpiresAt = undefined;
  await user.save();

  return publicUser(user);
}

export async function resendConfirmation(emailInput) {
  await connectDb();
  const user = await User.findOne({ email: normalizeEmail(emailInput) });
  if (!user) throw Object.assign(new Error('No account found for that email.'), { status: 404 });
  if (user.emailConfirmed) throw Object.assign(new Error('This account is already confirmed.'), { status: 400 });

  const token = createConfirmationToken();
  user.emailConfirmationToken = token;
  user.emailConfirmationExpiresAt = tokenExpiresAt();
  await user.save();

  const emailResult = await sendConfirmationEmail(user, token).catch(() => ({
    sent: false,
    url: null
  }));
  return { emailSent: emailResult.sent, confirmationUrl: emailResult.url };
}
