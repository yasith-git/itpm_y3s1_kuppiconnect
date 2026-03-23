import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "../styles/class_creation_scheduling/login.css";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });
  const [notification, setNotification] = useState({
    visible: false,
    type: "success",
    text: "",
  });

  const validateLogin = (data) => {
    const nextErrors = {
      email: "",
      password: "",
    };
    const emailValue = data.email.trim();
    const passwordValue = data.password.trim();

    if (!emailValue) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!passwordValue) {
      nextErrors.password = "Password is required.";
    } else if (passwordValue.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    return nextErrors;
  };

  const showNotification = (type, text) => {
    setNotification({ visible: true, type, text });

    setTimeout(() => {
      setNotification((prev) => ({ ...prev, visible: false }));
    }, 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validateLogin(formData);
    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      showNotification("error", "Please fix validation errors.");
      return;
    }

    const savedAccountRaw = localStorage.getItem("kuppiConductorAccount");
    if (!savedAccountRaw) {
      showNotification("error", "No conductor account found. Please sign up first.");
      return;
    }

    let savedAccount = null;
    try {
      savedAccount = JSON.parse(savedAccountRaw);
    } catch {
      showNotification("error", "Stored account data is invalid. Please sign up again.");
      return;
    }

    const emailValue = formData.email.trim().toLowerCase();
    const passwordValue = formData.password.trim();
    const isMockLoginSuccess =
      savedAccount?.email?.toLowerCase() === emailValue && savedAccount?.password === passwordValue;

    if (isMockLoginSuccess) {
      showNotification("success", "Login successful.");
      setTimeout(() => {
        navigate("/home");
      }, 500);
    } else {
      showNotification("error", "Login unsuccessful. Check your email or password.");
    }

    console.log("Login payload:", formData);
  };

  return (
    <div className="conductor-login-wrapper">
      {notification.visible && (
        <div className={`conductor-login-toast conductor-login-toast-${notification.type}`} role="status" aria-live="polite">
          {notification.text}
        </div>
      )}

      <div className="conductor-login-layout">
        <section className="conductor-brand-panel">
          <p className="conductor-brand-tag">Student to Student Learning Platform</p>
          <h1 className="conductor-brand-title">KuppiConnect</h1>
          <p className="conductor-brand-description">
            A modern platform to organize Kuppi classes, manage schedules, and run peer learning
            sessions from one place.
          </p>
        </section>

        <section className="conductor-login-card">

          <h2 className="conductor-login-title">Conductor Login</h2>
          <p className="conductor-login-subtitle">Sign in to manage your Kuppi classes.</p>

          <form onSubmit={handleSubmit} className="conductor-login-form">
            <label className="conductor-login-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className={`conductor-login-input${errors.email ? " conductor-login-input-error" : ""}`}
            />
            {errors.email && <p className="conductor-login-field-error">{errors.email}</p>}

            <label className="conductor-login-label" htmlFor="password">
              Password
            </label>
            <div className="conductor-login-password-wrap">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                minLength={8}
                className={`conductor-login-input${errors.password ? " conductor-login-input-error" : ""}`}
              />
              <button
                type="button"
                className="conductor-login-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" className="conductor-login-eye-icon" aria-hidden="true">
                    <path d="M2 5.27 3.28 4 20 20.72 18.73 22l-2.45-2.45A10.94 10.94 0 0 1 12 20c-5 0-9.27-3.11-11-8 1.01-2.84 2.99-5.1 5.52-6.47L2 5.27Zm7.13 7.13 3.74 3.74A3 3 0 0 1 9.13 12.4Zm5.74 5.74-1.56-1.56A3 3 0 0 0 7.42 10.7L5.8 9.08A9.52 9.52 0 0 0 3.07 12c1.55 4.04 5.03 6.5 8.93 6.5 1.01 0 1.99-.17 2.87-.48ZM12 6c5 0 9.27 3.11 11 8-.55 1.55-1.36 2.93-2.38 4.08l-1.43-1.43A9.5 9.5 0 0 0 20.93 14c-1.55-4.04-5.03-6.5-8.93-6.5-.92 0-1.81.14-2.64.4L7.67 6.2C9.02 6.07 10.47 6 12 6Z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="conductor-login-eye-icon" aria-hidden="true">
                    <path d="M12 5c5 0 9.27 3.11 11 8-1.73 4.89-6 8-11 8s-9.27-3.11-11-8c1.73-4.89 6-8 11-8Zm0 2C8.1 7 4.62 9.46 3.07 13 4.62 16.54 8.1 19 12 19s7.38-2.46 8.93-6C19.38 9.46 15.9 7 12 7Zm0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && <p className="conductor-login-field-error">{errors.password}</p>}

            <button type="submit" className="conductor-login-button">
              Login
            </button>

            <p className="conductor-signup-row">
              Don't have an account?{" "}
              <Link to="/signup" className="conductor-signup-link">
                Sign Up
              </Link>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Login;
