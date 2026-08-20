import { User } from '../models/User.js';
import {
  confirmEmail,
  loginUser,
  publicUser,
  registerUser,
  resendConfirmation
} from '../services/authService.js';

function handleError(res, error) {
  res.status(error.status || 500).json({ message: error.message || 'Something went wrong.' });
}

export async function register(req, res) {
  try {
    const result = await registerUser(req.body);
    const message = result.emailSent
      ? 'Account created. Please check your email to confirm your account.'
      : 'Account created, but confirmation email could not be sent.';
    res.status(201).json({ ...result, message });
  } catch (error) {
    handleError(res, error);
  }
}

export async function login(req, res) {
  try {
    res.json(await loginUser(req.body));
  } catch (error) {
    handleError(res, error);
  }
}

export async function me(req, res) {
  res.json({ user: publicUser(req.user) });
}

export async function confirm(req, res) {
  try {
    const user = await confirmEmail(req.query.token);
    res.json({ user, message: 'Email confirmed. You can now log in.' });
  } catch (error) {
    handleError(res, error);
  }
}

export async function resend(req, res) {
  try {
    const result = await resendConfirmation(req.body.email);
    const message = result.emailSent
      ? 'Confirmation email sent.'
      : 'Confirmation email could not be sent.';
    res.json({ ...result, message });
  } catch (error) {
    handleError(res, error);
  }
}

export async function salesUsers(_req, res) {
  try {
    const users = await User.find({ role: 'sales' }).sort({ name: 1 }).select('name email role');
    res.json(users);
  } catch (error) {
    handleError(res, error);
  }
}
