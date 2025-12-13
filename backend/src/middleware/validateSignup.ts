import { Request, Response, NextFunction } from 'express';
import { validatePassword } from '../utils/passwordPolicy';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSignup(req: Request, res: Response, next: NextFunction) {
  const { name, email, password, confirmPassword } = req.body ?? {};
  const errors: Record<string, string> = {};

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.name = 'Name is required';
  }
  if (!email || typeof email !== 'string' || !emailRegex.test(email)) {
    errors.email = 'Valid email is required';
  }
  if (!password || typeof password !== 'string') {
    errors.password = 'Password is required';
  } else {
    const policy = validatePassword(password);
    if (!policy.valid) {
      errors.password = policy.errors.join('; ');
    }
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'VALIDATION_ERROR', details: errors });
  }

  next();
}
