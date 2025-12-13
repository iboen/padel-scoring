export type FieldErrors = Partial<
  Record<'name' | 'email' | 'password' | 'confirmPassword', string>
>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UPPER = /[A-Z]/;
const LOWER = /[a-z]/;
const NUMBER = /[0-9]/;
const SPECIAL = /[^A-Za-z0-9]/;

export function validateEmail(email: string): boolean {
  return EMAIL_RE.test(email);
}

export function validatePassword(
  password: string,
  opts?: { min?: number; max?: number },
): { valid: boolean; errors: string[] } {
  const min = opts?.min ?? 8;
  const max = opts?.max ?? 64;
  const errors: string[] = [];
  if (password.length < min) errors.push(`At least ${min} characters`);
  if (password.length > max) errors.push(`At most ${max} characters`);
  if (!UPPER.test(password)) errors.push('At least one uppercase letter');
  if (!LOWER.test(password)) errors.push('At least one lowercase letter');
  if (!NUMBER.test(password)) errors.push('At least one number');
  if (!SPECIAL.test(password)) errors.push('At least one special character');
  return { valid: errors.length === 0, errors };
}

export function validateSignupForm(fields: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}): {
  valid: boolean;
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};
  if (!fields.name.trim()) errors.name = 'Name is required';
  if (!validateEmail(fields.email)) errors.email = 'Enter a valid email';
  const pass = validatePassword(fields.password);
  if (!pass.valid) errors.password = pass.errors.join('; ');
  if (fields.confirmPassword !== '' && fields.confirmPassword !== fields.password)
    errors.confirmPassword = 'Passwords do not match';
  return { valid: Object.keys(errors).length === 0, errors };
}
