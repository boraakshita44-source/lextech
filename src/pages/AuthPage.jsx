import React, { useState, useMemo } from 'react';
import { Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Scale,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

function computePasswordStrength(pw) {
  if (!pw) return { score: 0, label: 'Enter a password', level: 'none' };
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) score += 1;

  if (score <= 1) return { score: 1, label: 'Weak', level: 'weak' };
  if (score === 2) return { score: 2, label: 'Fair', level: 'fair' };
  if (score === 3) return { score: 3, label: 'Good', level: 'good' };
  return { score: 4, label: 'Strong', level: 'strong' };
}

export default function AuthPage({ mode = 'login' }) {
  const isSignup = mode === 'signup';
  const { user, login, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/app';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState({});

  const strength = useMemo(() => computePasswordStrength(password), [password]);

  if (user) {
    return <Navigate to="/app" replace />;
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const nameError = isSignup && touched.fullName && fullName.trim().length < 2
    ? 'Full name must be at least 2 characters.'
    : '';
  const emailError = touched.email && !emailValid
    ? 'Please enter a valid email address.'
    : '';
  const passwordError = touched.password && password.length < 8
    ? 'Password must be at least 8 characters.'
    : '';
  const confirmError = isSignup && touched.confirmPassword && confirmPassword !== password
    ? 'Passwords do not match.'
    : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ fullName: true, email: true, password: true, confirmPassword: true });
    setError('');
    setInfoMsg('');

    if (!emailValid || password.length < 8) return;
    if (isSignup && (fullName.trim().length < 2 || confirmPassword !== password)) return;

    setSubmitting(true);
    try {
      if (isSignup) {
        await signup({ fullName, email, password });
      } else {
        await login({ email, password });
      }
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    setError('');
    setInfoMsg(
      'Password reset links are not enabled in this demo environment. Create a new account or contact your workspace administrator.'
    );
  };

  return (
    <div className="auth-split">
      {/* Left visual column */}
      <aside className="auth-visual" aria-label="LexTech AI overview">
        <div className="auth-visual-glow" aria-hidden="true" />

        <div className="auth-visual-top">
          <Link to="/" className="auth-visual-brand">
            <span className="auth-mark" aria-hidden="true">
              <Scale size={17} strokeWidth={2.2} />
            </span>
            <span>
              <strong>LexTech AI</strong>
              <span className="cap">IP + software RAG</span>
            </span>
          </Link>
        </div>

        <motion.div
          className="auth-visual-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="auth-orbit-badge">
            <span className="pub-dot" aria-hidden="true" />
            <span>Private RAG workspace</span>
          </div>
          <h2>
            IP and software guidance, <em>grounded</em> in real sources.
          </h2>
          <p>
            Index internal policies, check open-source licences and keep every research
            thread inside your private workspace.
          </p>

          <div className="auth-mini-cards">
            <div className="auth-mini-card">
              <span>Patents</span>
              <strong>35 U.S.C. §101 · EPC · 3(k)</strong>
            </div>
            <div className="auth-mini-card">
              <span>Open source</span>
              <strong>AGPLv3 · Apache-2.0 · SBOM</strong>
            </div>
            <div className="auth-mini-card">
              <span>Languages</span>
              <strong>8+ scripts, cross-lingual</strong>
            </div>
          </div>
        </motion.div>

        <div className="auth-visual-foot">
          <Link to="/" className="auth-back-link">
            <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </aside>

      {/* Right form column */}
      <main className="auth-form-pane">
        <motion.div
          className="auth-form-box"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="auth-mobile-bar">
            <div className="auth-mobile-brand">
              <Link to="/" className="auth-visual-brand">
                <span className="auth-mark" aria-hidden="true">
                  <Scale size={15} strokeWidth={2.2} />
                </span>
                <span>
                  <strong>LexTech AI</strong>
                </span>
              </Link>
            </div>
            <Link to="/" className="auth-back-link auth-mobile-back">
              <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>Back to home</span>
            </Link>
          </div>

          <h1>{isSignup ? 'Create your workspace' : 'Welcome back'}</h1>
          <p className="auth-subtitle">
            {isSignup
              ? 'Sign up to open your private multilingual IP and tech RAG workspace.'
              : 'Log in to reach your saved sessions, documents and IP tools.'}
          </p>

          {error && (
            <div className="auth-alert auth-alert-error" role="alert">
              <AlertCircle size={15} strokeWidth={1.8} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{error}</span>
            </div>
          )}

          {infoMsg && (
            <div className="auth-alert auth-alert-info" role="status">
              <CheckCircle2 size={15} strokeWidth={1.8} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{infoMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {isSignup && (
              <div className="auth-field">
                <label htmlFor="auth-fullname">Full name</label>
                <input
                  id="auth-fullname"
                  type="text"
                  autoComplete="name"
                  className={`auth-input ${nameError ? 'has-error' : ''}`}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
                  placeholder="Aarav Mehta"
                  required
                />
                {nameError && <span className="auth-field-error">{nameError}</span>}
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                className={`auth-input ${emailError ? 'has-error' : ''}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                placeholder="you@company.com"
                required
              />
              {emailError && <span className="auth-field-error">{emailError}</span>}
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="auth-password">Password</label>
                {!isSignup && (
                  <button
                    type="button"
                    className="auth-text-btn"
                    onClick={handleForgotPassword}
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="auth-pw-wrap">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  className={`auth-input ${passwordError ? 'has-error' : ''}`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                  placeholder="Minimum 8 characters"
                  required
                />
                <button
                  type="button"
                  className="auth-pw-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} strokeWidth={1.8} /> : <Eye size={16} strokeWidth={1.8} />}
                </button>
              </div>
              {passwordError && <span className="auth-field-error">{passwordError}</span>}

              {isSignup && password.length > 0 && (
                <div className="pw-strength" aria-live="polite">
                  <div className="pw-strength-bars">
                    {[1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        className={`pw-strength-bar ${strength.score >= step ? `active-${strength.level}` : ''}`}
                      />
                    ))}
                  </div>
                  <span className="pw-strength-label">{strength.label}</span>
                </div>
              )}
            </div>

            {isSignup && (
              <div className="auth-field">
                <label htmlFor="auth-confirm">Confirm password</label>
                <div className="auth-pw-wrap">
                  <input
                    id="auth-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    className={`auth-input ${confirmError ? 'has-error' : ''}`}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, confirmPassword: true }))}
                    placeholder="Re-enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="auth-pw-toggle"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    {showConfirm ? <EyeOff size={16} strokeWidth={1.8} /> : <Eye size={16} strokeWidth={1.8} />}
                  </button>
                </div>
                {confirmError && <span className="auth-field-error">{confirmError}</span>}
              </div>
            )}

            <button
              type="submit"
              className="st-btn st-btn-ink auth-submit-btn"
              disabled={submitting}
            >
              <span>{submitting ? (isSignup ? 'Creating workspace…' : 'Logging in…') : (isSignup ? 'Get started' : 'Log in')}</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          </form>

          <div className="auth-switch">
            {isSignup ? (
              <span>
                Already have an account? <Link to="/login">Log in</Link>
              </span>
            ) : (
              <span>
                New to LexTech AI? <Link to="/signup">Create an account</Link>
              </span>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
