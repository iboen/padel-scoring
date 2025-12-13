import { Pool } from 'pg';

const databaseUrl = process.env.DATABASE_URL;

export const pool = databaseUrl ? new Pool({ connectionString: databaseUrl }) : undefined;

export const assertDb = () => {
  if (!pool) {
    throw new Error('DATABASE_URL is not configured');
  }
};
