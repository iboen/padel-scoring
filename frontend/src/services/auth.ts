import axios from 'axios';

const API_BASE = (import.meta as any)?.env?.VITE_API_URL || 'http://localhost:3001';

export type SignupPayload = {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
};

export type AuthUser = { id: number; name: string; email: string };

export async function signup(payload: SignupPayload): Promise<{ token: string; user: AuthUser }> {
  const res = await axios.post(`${API_BASE}/auth/signup`, payload);
  return res.data;
}
