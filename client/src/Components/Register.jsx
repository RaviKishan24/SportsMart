import React, { useState, useEffect, useRef } from "react";
import "./Login.css";       // shared .auth-* styles
import "./Register.css";    // Register-specific additions
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUserAction } from "../redux/actions/user";
import { RESET_USER_FLAGS } from "../redux/constants/user";
import { toast } from "sonner";
import { FaSpinner } from "react-icons/fa";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [profilePic, setProfilePic] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const cloudinaryRef = useRef();
  const widgetRef = useRef();
  const dobRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoading = useSelector((s) => s.userGS.isLoading);
  const success = useSelector((s) => s.userGS.success);
  const failure = useSelector((s) => s.userGS.failure);

  // Cloudinary upload widget
  useEffect(() => {
    if (!window.cloudinary) return;
    cloudinaryRef.current = window.cloudinary;
    widgetRef.current = cloudinaryRef.current.createUploadWidget(
      { cloudName: "dz1q2cvvc", uploadPreset: "iwhry85z" },
      (error, result) => {
        if (!error && result?.event === "success" && result.info?.secure_url) {
          setProfilePic(result.info.secure_url);
        }
      }
    );
  }, []);

  const openUploadWidget = () => {
    if (!widgetRef.current) {
      toast.error("Upload is not ready yet. Please try again.");
      return;
    }
    widgetRef.current.open();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    localStorage.setItem("email", email);
    localStorage.setItem("otpExpirationTime", Date.now() + 5 * 60 * 1000);

    dispatch(
      registerUserAction(
        {
          name,
          email,
          mobile: Number(mobile),
          password,
          dob,
          gender,
          profilePic,
        },
        navigate
      )
    );
  };

  useEffect(() => {
    if (success) {
      toast.success("Registration successful!");
      dispatch({ type: RESET_USER_FLAGS });
    }
    if (failure) {
      toast.error(failure);
      dispatch({ type: RESET_USER_FLAGS });
    }
    return () => {
      dispatch({ type: RESET_USER_FLAGS });
    };
  }, [success, failure, dispatch]);

  const passwordsMismatch = confirmPassword && password !== confirmPassword;

  return (
    <section className="auth-page">
      <div className="auth-card auth-card--wide">
        <header className="auth-header">
          <span className="auth-kicker">Join the team</span>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">
            Gear up and start shopping in under a minute.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Name */}
          <div className="auth-field">
            <label htmlFor="reg-name" className="auth-label">
              Full name
            </label>
            <div className="auth-input-wrap">
              <i className="fa-solid fa-user auth-input-icon" aria-hidden="true" />
              <input
                id="reg-name"
                type="text"
                className="auth-input"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Email */}
          <div className="auth-field">
            <label htmlFor="reg-email" className="auth-label">
              Email
            </label>
            <div className="auth-input-wrap">
              <i
                className="fa-solid fa-envelope auth-input-icon"
                aria-hidden="true"
              />
              <input
                id="reg-email"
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

          {/* Mobile */}
          <div className="auth-field">
            <label htmlFor="reg-mobile" className="auth-label">
              Mobile number
            </label>
            <div className="auth-input-wrap">
              <i className="fa-solid fa-phone auth-input-icon" aria-hidden="true" />
              <input
                id="reg-mobile"
                type="tel"
                className="auth-input"
                placeholder="10-digit mobile number"
                value={mobile}
                onChange={(e) =>
                  setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                autoComplete="tel"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* DOB + Gender */}
          <div className="auth-row">
            <div className="auth-field">
              <label htmlFor="reg-dob" className="auth-label">
                Date of birth
              </label>
              <div
                className="auth-input-wrap"
                onClick={() => dobRef.current?.showPicker?.()}
                style={{ cursor: "pointer" }}
              >
                <i
                  className="fa-solid fa-calendar auth-input-icon"
                  aria-hidden="true"
                />
                <input
                  id="reg-dob"
                  ref={dobRef}
                  type="date"
                  className="auth-input"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  max={new Date().toISOString().split("T")[0]}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-gender" className="auth-label">
                Gender
              </label>
              <div className="auth-input-wrap">
                <i
                  className="fa-solid fa-venus-mars auth-input-icon"
                  aria-hidden="true"
                />
                <select
                  id="reg-gender"
                  className="auth-input auth-select"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  required
                  disabled={isLoading}
                >
                  <option value="" disabled>
                    Select gender
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Profile picture */}
          <div className="auth-field">
            <label className="auth-label">
              Profile picture
              <span className="auth-optional">(optional)</span>
            </label>
            <button
              type="button"
              className="auth-upload"
              onClick={openUploadWidget}
              disabled={isLoading}
            >
              {profilePic ? (
                <>
                  <img
                    src={profilePic}
                    alt="Profile preview"
                    className="auth-upload-preview"
                  />
                  <span>Change image</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-camera" aria-hidden="true" />
                  <span>Upload image</span>
                </>
              )}
            </button>
          </div>

          {/* Password */}
          <div className="auth-field">
            <label htmlFor="reg-password" className="auth-label">
              Password
            </label>
            <div className="auth-input-wrap">
              <i className="fa-solid fa-lock auth-input-icon" aria-hidden="true" />
              <input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                className="auth-input auth-input--with-eye"
                placeholder="Create a password (min 6 characters)"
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

          {/* Confirm password */}
          <div className="auth-field">
            <label htmlFor="reg-confirm" className="auth-label">
              Confirm password
            </label>
            <div className="auth-input-wrap">
              <i className="fa-solid fa-lock auth-input-icon" aria-hidden="true" />
              <input
                id="reg-confirm"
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
            {passwordsMismatch && (
              <p className="auth-error">Passwords do not match</p>
            )}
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
                <span>Creating account…</span>
              </>
            ) : (
              <>
                <span>Create account</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="auth-footer">
          Already have an account?
          <Link to="/Login" className="auth-link">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Register;