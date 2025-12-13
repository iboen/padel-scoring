import { PropsWithChildren, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store';

interface ProtectedRouteProps extends PropsWithChildren {
  redirectTo?: string;
}

const ProtectedRoute = ({ redirectTo = '/login', children }: ProtectedRouteProps) => {
  const location = useLocation();
  const hydrate = useAuthStore((s) => s.hydrate);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="card max-w-xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Protected
          </p>
          <h1 className="mb-2 text-2xl font-bold text-slate-900">Authentication Required</h1>
          <p className="mb-4 text-slate-600">
            This route is protected. Replace this placeholder with your auth flow. Redirecting to
            login...
          </p>
          <Navigate to={redirectTo} state={{ from: location }} replace />
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
