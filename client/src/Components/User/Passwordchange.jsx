import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { FaSpinner } from "react-icons/fa";
import {
  sendotpAction,
  updatepasswordAction,
  verifyOTPAction,
} from "../../redux/actions/user";
import { RESET_USER_FLAGS } from "../../redux/constants/user";
import "../Login.css";           // reuse .auth-* inputs + card
import "./Passwordchange.css";

const STEPS = [
  { n: 1, label: "Email" },
  { n: 2, label: "Verify" },
  { n: 3, label: "Reset" },
];

function Passwordchange() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoading = useSelector((s) => s.userGS.isLoading);
  const success = useSelector((s) => s.userGS.success);
  const failure = useSelector((s) => s.userGS.failure);

  const handleSendOTP = () => {
    if (!email.trim()) {
      toast.error("Please enter your email");
      return;
    }
    dispatch(sendotpAction(email.trim()));
  };

  const handleVerifyOTP = () => {
    if (!otp.trim()) {
      toast.error("Please enter the OTP");
      return;
    }
    dispatch(verifyOTPAction(otp.trim()));
  };

  const handleChangePassword = () => {
    if (!password || !confirmPassword) {
      toast.error("Please fill both password fields");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    dispatch(updatepasswordAction(password));
  };

  useEffect(() => {
    if (success === "OTP Sent Successfully") {
      setStep(2);
      dispatch({ type: RESET_USER_FLAGS });
    } else if (success === "OTP Verified Successfully") {
      setStep(3);
      dispatch({ type: RESET_USER_FLAGS });
    } else if (success === "Password Changed Successfully") {
      toast.success("Password updated. Please sign in.");
      dispatch({ type: RESET_USER_FLAGS });
      navigate("/Login");
    }
  }, [success, dispatch, navigate]);

  useEffect(() => {
    if (failure) {
      toast.error(failure);
      dispatch({ type: RESET_USER_FLAGS });
    }
  }, [failure, dispatch]);

  return (
    <section className="auth-page">
      <div className="auth-card pw-card">
        <header className="auth-header">
          <span className="auth-kicker">Reset password</span>
          <h1 className="auth-title">
            {step === 1 && "Forgot password?"}
            {step === 2 && "Check your inbox"}
            {step === 3 && "Set new password"}
          </h1>
          <p className="auth-subtitle">
            {step === 1 && "Enter your registered email and we'll send you a code."}
            {step === 2 && `We sent a 6-digit code to ${email}.`}
            {step === 3 && "Choose a strong password to protect your account."}
          </p>
        </header>

        {/* Step indicator */}
        <ol className="pw-steps" aria-label="Progress">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className={`pw-step ${
                step > s.n ? "is-done" : step === s.n ? "is-active" : ""
              }`}
              aria-current={step === s.n ? "step" : undefined}
            >
              <span className="pw-step-num">
                {step > s.n ? <i className="fa-solid fa-check" /> : s.n}
              </span>
              <span className="pw-step-label">{s.label}</span>
            </li>
          ))}
        </ol>

        {/* ---------- Step 1: Email ---------- */}
        {step === 1 && (
          <div className="auth-form">
            <div className="auth-field">
              <label htmlFor="pw-email" className="auth-label">
                Email
              </label>
              <div className="auth-input-wrap">
                <i
                  className="fa-solid fa-envelope auth-input-icon"
                  aria-hidden="true"
                />
                <input
                  id="pw-email"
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

            <button
              type="button"
              className="btn auth-submit"
              onClick={handleSendOTP}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <FaSpinner className="spin-loader" />
                  <span>Sending…</span>
                </>
              ) : (
                <>
                  <span>Send code</span>
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}

        {/* ---------- Step 2: OTP ---------- */}
        {step === 2 && (
          <div className="auth-form">
            <div className="auth-field">
              <label htmlFor="pw-otp" className="auth-label">
                Verification code
              </label>
              <div className="auth-input-wrap">
                <i
                  className="fa-solid fa-keyboard auth-input-icon"
                  aria-hidden="true"
                />
                <input
                  id="pw-otp"
                  type="text"
                  inputMode="numeric"
                  className="auth-input pw-otp-input"
                  placeholder="••••••"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  maxLength={6}
                  autoComplete="one-time-code"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn auth-submit"
              onClick={handleVerifyOTP}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <FaSpinner className="spin-loader" />
                  <span>Verifying…</span>
                </>
              ) : (
                <>
                  <span>Verify code</span>
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </>
              )}
            </button>

            <button
              type="button"
              className="pw-back"
              onClick={() => {
                setStep(1);
                setOtp("");
              }}
              disabled={isLoading}
            >
              <i className="fa-solid fa-arrow-left" aria-hidden="true" />
              Use a different email
            </button>
          </div>
        )}

        {/* ---------- Step 3: New password ---------- */}
        {step === 3 && (
          <div className="auth-form">
            <div className="auth-field">
              <label htmlFor="pw-new" className="auth-label">
                New password
              </label>
              <div className="auth-input-wrap">
                <i
                  className="fa-solid fa-lock auth-input-icon"
                  aria-hidden="true"
                />
                <input
                  id="pw-new"
                  type={showPassword ? "text" : "password"}
                  className="auth-input auth-input--with-eye"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={6}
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

            <div className="auth-field">
              <label htmlFor="pw-confirm" className="auth-label">
                Confirm new password
              </label>
              <div className="auth-input-wrap">
                <i
                  className="fa-solid fa-lock auth-input-icon"
                  aria-hidden="true"
                />
                <input
                  id="pw-confirm"
                  type={showPassword ? "text" : "password"}
                  className="auth-input"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn auth-submit"
              onClick={handleChangePassword}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <FaSpinner className="spin-loader" />
                  <span>Updating…</span>
                </>
              ) : (
                <>
                  <span>Update password</span>
                  <i className="fa-solid fa-check" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Passwordchange;