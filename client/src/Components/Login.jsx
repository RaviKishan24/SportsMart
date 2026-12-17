import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LoginAction } from "../redux/actions/user";
import { RESET_USER_FLAGS } from "../redux/constants/user";
import { toast } from "sonner";
import { FaSpinner } from "react-icons/fa";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoading = useSelector((s) => s.userGS.isLoading);
  const success = useSelector((s) => s.userGS.success);
  const failure = useSelector((s) => s.userGS.failure);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(LoginAction({ email, password }, navigate));
  };

  useEffect(() => {
    if (success === "Login Successfull") {
      toast.success("Login Successfully");
      dispatch({ type: RESET_USER_FLAGS });
    }
    if (failure) {
      toast.error(failure);
      dispatch({ type: RESET_USER_FLAGS });
    }
  }, [success, failure, dispatch]);

  useEffect(() => {
    return () => {
      dispatch({ type: RESET_USER_FLAGS });
    };
  }, [dispatch]);

  return (
    <section className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <span className="auth-kicker">Sign in</span>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">
            Let's get you back in the game.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {/* Email */}
          <div className="auth-field">
            <label htmlFor="login-email" className="auth-label">
              Email
            </label>
            <div className="auth-input-wrap">
              <i className="fa-solid fa-envelope auth-input-icon" aria-hidden="true" />
              <input
                id="login-email"
                type="email"
                className="auth-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password */}
          <div className="auth-field">
            <div className="auth-field-row">
              <label htmlFor="login-password" className="auth-label">
                Password
              </label>
              <Link to="/changepassword" className="auth-link-sm">
                Forgot?
              </Link>
            </div>
            <div className="auth-input-wrap">
              <i className="fa-solid fa-lock auth-input-icon" aria-hidden="true" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                className="auth-input auth-input--with-eye"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                className="auth-eye"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                <i
                  className={`fa-solid ${
                    showPassword ? "fa-eye-slash" : "fa-eye"
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn auth-submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <FaSpinner className="spin-loader" />
                <span>Signing in…</span>
              </>
            ) : (
              <>
                <span>Sign in</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        {/* Social sign-in */}
        <div className="auth-socials">
          <button
            type="button"
            className="auth-social auth-social--google"
            onClick={() => toast.info("Google sign-in coming soon")}
          >
            <i className="fa-brands fa-google" aria-hidden="true" />
            <span>Google</span>
          </button>
          <button
            type="button"
            className="auth-social auth-social--facebook"
            onClick={() => toast.info("Facebook sign-in coming soon")}
          >
            <i className="fa-brands fa-facebook" aria-hidden="true" />
            <span>Facebook</span>
          </button>
        </div>

        {/* Register CTA */}
        <p className="auth-footer">
          Don't have an account?
          <Link to="/Register" className="auth-link">
            Create one
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Login;