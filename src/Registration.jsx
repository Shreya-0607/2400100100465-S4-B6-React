// Registration.jsx
import { useState } from "react";

// In-memory user store — replace with real API calls
const USERS = {};

export default function Registration({ onLogin }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (mode === "register" && !form.name.trim()) {
      e.name = "Full name is required.";
    }
    if (!form.email.includes("@")) {
      e.email = "Enter a valid email.";
    }
    if (form.password.length < 6) {
      e.password = "Password must be at least 6 characters.";
    }
    if (mode === "register" && form.password !== form.confirm) {
      e.confirm = "Passwords do not match.";
    }
    return e;
  };

  const submit = () => {
    const e = validate();
    setErrors(e);
    setGlobalError("");
    if (Object.keys(e).length > 0) return;

    setLoading(true);

    setTimeout(() => {
      if (mode === "register") {
        if (USERS[form.email]) {
          setGlobalError("An account with this email already exists.");
          setLoading(false);
          return;
        }
        USERS[form.email] = { name: form.name, password: form.password };
        onLogin({ name: form.name, email: form.email });
      } else {
        const user = USERS[form.email];
        if (!user || user.password !== form.password) {
          setGlobalError("Incorrect email or password.");
          setLoading(false);
          return;
        }
        onLogin({ name: user.name, email: form.email });
      }
    }, 900);
  };

  const toggle = () => {
    setMode((m) => (m === "login" ? "register" : "login"));
    setErrors({});
    setGlobalError("");
    setForm({ name: "", email: "", password: "", confirm: "" });
  };

  return (
    <div className="auth-shell">
      {/* Left decorative panel */}
      <div className="auth-panel">
        <div className="auth-panel-logo">
          Nova<span>.</span>
        </div>
        <div className="auth-panel-quote">
          <blockquote>
            &ldquo;The best way to predict the future is to create it.&rdquo;
          </blockquote>
          <cite>— Peter Drucker</cite>
        </div>
        <div className="auth-panel-dots">
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-form-area">
        <div className="auth-card">
          <h1 className="auth-heading">
            {mode === "login" ? "Welcome back." : "Create account."}
          </h1>

          <p className="auth-sub">
            {mode === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <a onClick={toggle}>Sign up</a>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <a onClick={toggle}>Sign in</a>
              </>
            )}
          </p>

          {globalError && (
            <div className="global-error">{globalError}</div>
          )}

          {mode === "register" && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                placeholder="Jane Doe"
                value={form.name}
                onChange={set("name")}
                className={errors.name ? "error-field" : ""}
              />
              {errors.name && (
                <div className="field-error">{errors.name}</div>
              )}
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={set("email")}
              className={errors.email ? "error-field" : ""}
            />
            {errors.email && (
              <div className="field-error">{errors.email}</div>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={set("password")}
              className={errors.password ? "error-field" : ""}
            />
            {errors.password && (
              <div className="field-error">{errors.password}</div>
            )}
          </div>

          {mode === "register" && (
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm Password"
                value={form.confirm}
                onChange={set("confirm")}
                className={errors.confirm ? "error-field" : ""}
              />
              {errors.confirm && (
                <div className="field-error">{errors.confirm}</div>
              )}
            </div>
          )}

          <button
            className="btn-primary"
            onClick={submit}
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "Sign In"
              : "Create Account"}
          </button>

          {mode === "login" && (
            <>
              <div className="divider">or</div>
              <div className="form-footer">
                <a onClick={toggle}>Create a new account</a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
