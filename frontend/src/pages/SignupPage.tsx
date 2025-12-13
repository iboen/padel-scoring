import React from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services';
import { useAuthStore } from '../store';
import { validateSignupForm, type FieldErrors } from '../utils/validation';

const SignupPage = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const { valid, errors: currentErrors } = validateSignupForm({
    name,
    email,
    password,
    confirmPassword,
  });
  const canSubmit = valid && !submitting;

  const onSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setErrors(currentErrors);
    setServerError(null);
    if (!valid) return;
    setSubmitting(true);
    try {
      const res = await authService.signup({ name, email, password, confirmPassword });
      setAuth(res.token, res.user);
      navigate('/profile', { replace: true });
    } catch (err: any) {
      const status = err?.response?.status;
      if (status === 409) {
        setServerError('An account with that email already exists');
      } else if (status === 400 && err?.response?.data?.details) {
        setErrors(err.response.data.details);
      } else {
        setServerError('Something went wrong. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">Auth</p>
        <h1 className="mb-4 text-2xl font-bold text-slate-900">Create your account</h1>
        {serverError && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {serverError}
          </div>
        )}
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full rounded border px-3 py-2 outline-none focus:ring-2 ${errors.name ? 'border-red-300 ring-red-200' : 'border-slate-300 focus:ring-slate-200'}`}
              placeholder="Jane Doe"
              autoComplete="name"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full rounded border px-3 py-2 outline-none focus:ring-2 ${errors.email ? 'border-red-300 ring-red-200' : 'border-slate-300 focus:ring-slate-200'}`}
              placeholder="jane@example.com"
              autoComplete="email"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full rounded border px-3 py-2 pr-20 outline-none focus:ring-2 ${errors.password ? 'border-red-300 ring-red-200' : 'border-slate-300 focus:ring-slate-200'}`}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            <ul className="mt-2 list-inside list-disc text-xs text-slate-500">
              <li>At least 8 characters</li>
              <li>At least one uppercase, one lowercase, one number</li>
              <li>At least one special character</li>
            </ul>
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`w-full rounded border px-3 py-2 pr-20 outline-none focus:ring-2 ${errors.confirmPassword ? 'border-red-300 ring-red-200' : 'border-slate-300 focus:ring-slate-200'}`}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
                onClick={() => setShowConfirm((s) => !s)}
                aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showConfirm ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className={`mt-2 inline-flex w-full items-center justify-center rounded bg-slate-900 px-4 py-2 font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <a className="text-slate-900 underline" href="/login">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
