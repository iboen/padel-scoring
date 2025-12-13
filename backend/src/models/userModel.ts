import { pool, assertDb } from '../config/db';

export type User = {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
};

export async function findUserByEmail(email: string): Promise<User | null> {
  assertDb();
  const res = await pool!.query<User>('SELECT * FROM users WHERE email = $1 LIMIT 1', [email]);
  return res.rows[0] ?? null;
}

export async function createUser(name: string, email: string, passwordHash: string): Promise<User> {
  assertDb();
  const res = await pool!.query<User>(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [name, email, passwordHash],
  );
  return res.rows[0];
}
