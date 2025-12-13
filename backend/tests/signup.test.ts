import request from 'supertest';
import app from '../src/app';

jest.mock('../src/models/userModel', () => ({
  findUserByEmail: jest.fn(),
  createUser: jest.fn(),
}));

import { findUserByEmail, createUser } from '../src/models/userModel';

describe('POST /auth/signup', () => {
  beforeEach(() => {
    (findUserByEmail as jest.Mock).mockReset();
    (createUser as jest.Mock).mockReset();
    process.env.JWT_SECRET = 'testsecret';
  });

  it('returns 201 and token on success', async () => {
    (findUserByEmail as jest.Mock).mockResolvedValue(null);
    (createUser as jest.Mock).mockResolvedValue({
      id: 1,
      name: 'Jane',
      email: 'jane@example.com',
      password_hash: 'x',
      created_at: new Date().toISOString(),
    });

    const res = await request(app)
      .post('/auth/signup')
      .send({
        name: 'Jane',
        email: 'jane@example.com',
        password: 'Str0ng!Pass',
        confirmPassword: 'Str0ng!Pass',
      })
      .expect(201);

    expect(res.body.token).toBeDefined();
    expect(res.body.user).toEqual({ id: 1, name: 'Jane', email: 'jane@example.com' });
  });

  it('returns 409 for duplicate email', async () => {
    (findUserByEmail as jest.Mock).mockResolvedValue({ id: 2 });

    const res = await request(app)
      .post('/auth/signup')
      .send({
        name: 'Jane',
        email: 'jane@example.com',
        password: 'Str0ng!Pass',
        confirmPassword: 'Str0ng!Pass',
      })
      .expect(409);

    expect(res.body.error).toBe('DUPLICATE_EMAIL');
  });

  it('returns 400 for invalid password', async () => {
    const res = await request(app)
      .post('/auth/signup')
      .send({
        name: 'Jane',
        email: 'jane@example.com',
        password: 'short',
        confirmPassword: 'short',
      })
      .expect(400);

    expect(res.body.error).toBe('VALIDATION_ERROR');
    expect(res.body.details.password).toBeDefined();
  });
});
