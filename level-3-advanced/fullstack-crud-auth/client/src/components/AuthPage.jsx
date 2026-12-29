import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthPage({ onNotify }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isRegister = mode === "register";

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    if (isRegister && trimmedName.length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setSubmitting(true);
    try {
      if (isRegister) {
        await register({ name: trimmedName, email: trimmedEmail, password });
        onNotify("Account created! Welcome to TaskFlow.", "success");
      } else {
        await login({ email: trimmedEmail, password });
        onNotify("Signed in successfully.", "success");
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="bg-ambient" aria-hidden="true" />

      <div className="auth-layout">
        <div className="auth-intro">
          <div className="brand-logo">
            TASKFLOW<span>.</span>
          </div>
          <h1>
            Manage every task.<br />
            <span className="text-accent">Secured by JWT.</span>
          </h1>
          <p>
            A full-stack CRUD task management platform built with Node.js,
            Express, MongoDB, React, bcrypt password hashing, and protected JWT routes.
          </p>

          <ul className="auth-highlights">
            <li>Create, search, filter, update, and delete personal tasks</li>
            <li>Hashed passwords with <code>bcryptjs</code> before database storage</li>
            <li>Stateless JWT authentication guarding every private API route</li>
            <li>Ownership-scoped MongoDB queries per signed-in user</li>
          </ul>
        </div>

        <div className="auth-card">
          <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={!isRegister}
              className={!isRegister ? "active" : ""}
              onClick={() => switchMode("login")}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isRegister}
              className={isRegister ? "active" : ""}
              onClick={() => switchMode("register")}
            >
              Create Account
            </button>
          </div>

          <h2>{isRegister ? "Get started" : "Welcome back"}</h2>
          <p className="auth-subtitle">
            {isRegister
              ? "Create your private workspace to start tracking tasks."
              : "Sign in to access your protected task dashboard."}
          </p>

          {error && (
            <div className="form-alert error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {isRegister && (
              <div className="field-group">
                <label htmlFor="auth-name">Full Name</label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Bishwjeet Das"
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className="field-group">
              <label htmlFor="auth-email">Email Address</label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="auth-password">Password</label>
              <div className="password-wrap">
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={submitting}
            >
              {submitting
                ? "Please wait..."
                : isRegister
                  ? "Create Account ↗"
                  : "Sign In ↗"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
