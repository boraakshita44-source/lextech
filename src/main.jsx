import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import './index.css';
import './styles/workspace.css';

const LandingPage = lazy(() => import('./pages/LandingPage.jsx'));
const AuthPage = lazy(() => import('./pages/AuthPage.jsx'));
const WorkspaceApp = lazy(() => import('./App.jsx'));

function RouteFallback() {
  return (
    <div className="route-loading-screen" aria-busy="true">
      <div className="route-loading-spinner" />
      <span>Loading LexTech AI…</span>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<AuthPage mode="login" />} />
              <Route path="/signup" element={<AuthPage mode="signup" />} />
              <Route
                path="/app"
                element={
                  <ProtectedRoute>
                    <WorkspaceApp />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/app/knowledge-base"
                element={
                  <ProtectedRoute>
                    <WorkspaceApp />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/app/tools"
                element={
                  <ProtectedRoute>
                    <WorkspaceApp />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  </React.StrictMode>
);
