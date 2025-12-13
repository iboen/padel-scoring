import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import NewMatchPage from './pages/NewMatchPage';
import ScoringPage from './pages/ScoringPage';
import './index.css';

import { useAuthStore } from './store';

const AuthGate = ({ children }: { children: React.ReactNode }) => {
  const _isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hydrate = useAuthStore((s) => s.hydrate);
  React.useEffect(() => {
    hydrate();
  }, [hydrate]);
  return <>{children}</>;
};

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/profile"
        element={
          <AuthGate>
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          </AuthGate>
        }
      />
      <Route
        path="/match/new"
        element={
          <AuthGate>
            <ProtectedRoute>
              <NewMatchPage />
            </ProtectedRoute>
          </AuthGate>
        }
      />
      <Route
        path="/match/:id"
        element={
          <AuthGate>
            <ProtectedRoute>
              <ScoringPage />
            </ProtectedRoute>
          </AuthGate>
        }
      />
    </Routes>
  </BrowserRouter>
);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
