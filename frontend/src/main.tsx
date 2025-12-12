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

const isAuthenticated = false; // Placeholder; replace with real auth state

const App = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route
                path="/profile"
                element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                        <ProfilePage />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/match/new"
                element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                        <NewMatchPage />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/match/:id"
                element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                        <ScoringPage />
                    </ProtectedRoute>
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
