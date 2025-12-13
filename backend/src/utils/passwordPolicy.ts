export type PasswordPolicyResult = {
  valid: boolean;
  errors: string[];
};

const UPPER = /[A-Z]/;
const LOWER = /[a-z]/;
const NUMBER = /[0-9]/;
const SPECIAL = /[^A-Za-z0-9]/;

export function validatePassword(
  password: string,
  opts?: { min?: number; max?: number },
): PasswordPolicyResult {
  const min = opts?.min ?? 8;
  const max = opts?.max ?? 64;
  const errors: string[] = [];

  if (typeof password !== 'string') {
    return { valid: false, errors: ['Password must be a string'] };
  }

  if (password.length < min) errors.push(`Password must be at least ${min} characters`);
  if (password.length > max) errors.push(`Password must be at most ${max} characters`);
  if (!UPPER.test(password)) errors.push('Password must include at least one uppercase letter');
  if (!LOWER.test(password)) errors.push('Password must include at least one lowercase letter');
  if (!NUMBER.test(password)) errors.push('Password must include at least one number');
  if (!SPECIAL.test(password)) errors.push('Password must include at least one special character');

  return { valid: errors.length === 0, errors };
}

export function getPasswordPolicyDescription(min = 8, max = 64): string[] {
  return [
    `At least ${min} characters`,
    `At most ${max} characters`,
    'At least one uppercase letter',
    'At least one lowercase letter',
    'At least one number',
    'At least one special character',
  ];
}
