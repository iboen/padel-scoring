import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createUser, findUserByEmail } from '../models/userModel';

export async function signup(req: Request, res: Response) {
  try {
    const secret = process.env.JWT_SECRET;
    const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
    if (!secret) {
      return res
        .status(500)
        .json({ error: 'SERVER_CONFIG_ERROR', message: 'JWT secret not configured' });
    }

    const { name, email, password } = req.body;

    const existing = await findUserByEmail(email);
    if (existing) {
      return res
        .status(409)
        .json({ error: 'DUPLICATE_EMAIL', message: 'An account with that email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await createUser(name, email.toLowerCase(), passwordHash);

    const token = jwt.sign({ sub: user.id, email: user.email }, secret, {
      expiresIn: expiresIn as any,
    });

    return res.status(201).json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error('Signup error', err);
    return res.status(500).json({ error: 'INTERNAL_SERVER_ERROR' });
  }
}
