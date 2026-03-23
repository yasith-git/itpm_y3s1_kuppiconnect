import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/class_creation_scheduling/SignUp.css";

const initialState = {
	fullName: "",
	email: "",
	password: "",
	confirmPassword: "",
};

const SignUp = () => {
	const [formData, setFormData] = useState(initialState);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [agree, setAgree] = useState(false);
	const [message, setMessage] = useState("");
	const [errors, setErrors] = useState({
		fullName: "",
		email: "",
		password: "",
		confirmPassword: "",
		agree: "",
	});
	const [showSuccessNotification, setShowSuccessNotification] = useState(false);
	const [notificationText, setNotificationText] = useState("");

	const showNotification = (text) => {
		setNotificationText(text);
		setShowSuccessNotification(true);

		setTimeout(() => {
			setShowSuccessNotification(false);
		}, 3000);
	};

	const passwordMatch = useMemo(
		() => formData.password === formData.confirmPassword,
		[formData.password, formData.confirmPassword]
	);

	const validateSignUp = (data, isAgreed) => {
		const nextErrors = {
			fullName: "",
			email: "",
			password: "",
			confirmPassword: "",
			agree: "",
		};

		const fullNameValue = data.fullName.trim();
		const emailValue = data.email.trim();
		const passwordValue = data.password.trim();

		if (!fullNameValue) {
			nextErrors.fullName = "Full name is required.";
		} else if (fullNameValue.length < 3) {
			nextErrors.fullName = "Full name must be at least 3 characters.";
		} else if (!/^[A-Za-z ]+$/.test(fullNameValue)) {
			nextErrors.fullName = "Full name can contain letters and spaces only.";
		}

		if (!emailValue) {
			nextErrors.email = "Email is required.";
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
			nextErrors.email = "Enter a valid email address.";
		}

		if (!passwordValue) {
			nextErrors.password = "Password is required.";
		} else if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(passwordValue)) {
			nextErrors.password = "Password must be 8+ characters with letters and numbers.";
		}

		if (!data.confirmPassword.trim()) {
			nextErrors.confirmPassword = "Confirm password is required.";
		} else if (data.confirmPassword !== data.password) {
			nextErrors.confirmPassword = "Password and confirm password do not match.";
		}

		if (!isAgreed) {
			nextErrors.agree = "You must confirm conductor access agreement.";
		}

		return nextErrors;
	};

	const handleChange = (event) => {
		const { name, value } = event.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		setErrors((prev) => ({ ...prev, [name]: "" }));
	};

	const handleAgreeChange = (event) => {
		setAgree(event.target.checked);
		setErrors((prev) => ({ ...prev, agree: "" }));
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		const nextErrors = validateSignUp(formData, agree);
		setErrors(nextErrors);

		if (Object.values(nextErrors).some((value) => value)) {
			setShowSuccessNotification(false);
			setMessage("Please fix validation errors.");
			return;
		}

		if (!passwordMatch) {
			setShowSuccessNotification(false);
			setMessage("Passwords do not match. Please check and try again.");
			return;
		}

		if (!agree) {
			setShowSuccessNotification(false);
			setMessage("Please confirm the conductor agreement to continue.");
			return;
		}

		setMessage("");
		localStorage.setItem(
			"kuppiConductorAccount",
			JSON.stringify({
				fullName: formData.fullName.trim(),
				email: formData.email.trim().toLowerCase(),
				password: formData.password.trim(),
				role: "conductor",
			})
		);
		showNotification("Account created successfully.");
		console.log("Conductor signup payload:", {
			...formData,
			role: "conductor",
		});

		setFormData(initialState);
		setShowPassword(false);
		setShowConfirmPassword(false);
		setAgree(false);
	};

	return (
		<div className="conductor-signup-wrapper">
			{showSuccessNotification && (
				<div className="conductor-signup-toast" role="status" aria-live="polite">
					{notificationText}
				</div>
			)}

			<div className="conductor-signup-layout">
				<section className="conductor-signup-brand-panel">
					<p className="conductor-signup-brand-tag">Conductor Access</p>
					<h1 className="conductor-signup-brand-title">KuppiConnect</h1>
					<p className="conductor-signup-brand-description">
						Build your own class lineup, schedule sessions, and guide student learning with a
						conductor-focused workspace.
					</p>
					
				</section>

				<section className="conductor-signup-card">

					<h2 className="conductor-signup-title">Conductor Sign Up</h2>
					<p className="conductor-signup-subtitle">
						Register as a conductor and start managing your classes.
					</p>

					<form className="conductor-signup-form" onSubmit={handleSubmit}>
						<div className="conductor-signup-credentials-shell">
							<p className="conductor-signup-credentials-title">Account Details</p>
							<div className="conductor-signup-field-grid">
								<div className="conductor-signup-field">
									<label htmlFor="fullName">Full Name</label>
									<input
										id="fullName"
										name="fullName"
										value={formData.fullName}
										onChange={handleChange}
										type="text"
										placeholder="Enter your full name"
										required
										className={errors.fullName ? "conductor-signup-input-error" : ""}
									/>
									{errors.fullName && (
										<p className="conductor-signup-field-error">{errors.fullName}</p>
									)}
								</div>

								<div className="conductor-signup-field">
									<label htmlFor="email">Email</label>
									<input
										id="email"
										name="email"
										value={formData.email}
										onChange={handleChange}
										type="email"
										placeholder="Enter your email"
										required
										className={errors.email ? "conductor-signup-input-error" : ""}
									/>
									{errors.email && (
										<p className="conductor-signup-field-error">{errors.email}</p>
									)}
								</div>

								<div className="conductor-signup-field">
									<label htmlFor="password">Password</label>
									<div className="conductor-signup-password-wrap">
										<input
											id="password"
											name="password"
											value={formData.password}
											onChange={handleChange}
											type={showPassword ? "text" : "password"}
											placeholder="Create password"
											minLength={8}
											required
											className={errors.password ? "conductor-signup-input-error" : ""}
										/>
										<button
											type="button"
											className="conductor-signup-password-toggle"
											onClick={() => setShowPassword((prev) => !prev)}
											aria-label={showPassword ? "Hide password" : "Show password"}
										>
											{showPassword ? (
												<svg viewBox="0 0 24 24" className="conductor-signup-eye-icon" aria-hidden="true">
													<path d="M2 5.27 3.28 4 20 20.72 18.73 22l-2.45-2.45A10.94 10.94 0 0 1 12 20c-5 0-9.27-3.11-11-8 1.01-2.84 2.99-5.1 5.52-6.47L2 5.27Zm7.13 7.13 3.74 3.74A3 3 0 0 1 9.13 12.4Zm5.74 5.74-1.56-1.56A3 3 0 0 0 7.42 10.7L5.8 9.08A9.52 9.52 0 0 0 3.07 12c1.55 4.04 5.03 6.5 8.93 6.5 1.01 0 1.99-.17 2.87-.48ZM12 6c5 0 9.27 3.11 11 8-.55 1.55-1.36 2.93-2.38 4.08l-1.43-1.43A9.5 9.5 0 0 0 20.93 14c-1.55-4.04-5.03-6.5-8.93-6.5-.92 0-1.81.14-2.64.4L7.67 6.2C9.02 6.07 10.47 6 12 6Z" />
												</svg>
											) : (
												<svg viewBox="0 0 24 24" className="conductor-signup-eye-icon" aria-hidden="true">
													<path d="M12 5c5 0 9.27 3.11 11 8-1.73 4.89-6 8-11 8s-9.27-3.11-11-8c1.73-4.89 6-8 11-8Zm0 2C8.1 7 4.62 9.46 3.07 13 4.62 16.54 8.1 19 12 19s7.38-2.46 8.93-6C19.38 9.46 15.9 7 12 7Zm0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" />
												</svg>
											)}
										</button>
									</div>
									{errors.password && (
										<p className="conductor-signup-field-error">{errors.password}</p>
									)}
								</div>

								<div className="conductor-signup-field">
									<label htmlFor="confirmPassword">Confirm Password</label>
									<div className="conductor-signup-password-wrap">
										<input
											id="confirmPassword"
											name="confirmPassword"
											value={formData.confirmPassword}
											onChange={handleChange}
											type={showConfirmPassword ? "text" : "password"}
											placeholder="Re-enter password"
											minLength={8}
											required
											className={errors.confirmPassword ? "conductor-signup-input-error" : ""}
										/>
										<button
											type="button"
											className="conductor-signup-password-toggle"
											onClick={() => setShowConfirmPassword((prev) => !prev)}
											aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
										>
											{showConfirmPassword ? (
												<svg viewBox="0 0 24 24" className="conductor-signup-eye-icon" aria-hidden="true">
													<path d="M2 5.27 3.28 4 20 20.72 18.73 22l-2.45-2.45A10.94 10.94 0 0 1 12 20c-5 0-9.27-3.11-11-8 1.01-2.84 2.99-5.1 5.52-6.47L2 5.27Zm7.13 7.13 3.74 3.74A3 3 0 0 1 9.13 12.4Zm5.74 5.74-1.56-1.56A3 3 0 0 0 7.42 10.7L5.8 9.08A9.52 9.52 0 0 0 3.07 12c1.55 4.04 5.03 6.5 8.93 6.5 1.01 0 1.99-.17 2.87-.48ZM12 6c5 0 9.27 3.11 11 8-.55 1.55-1.36 2.93-2.38 4.08l-1.43-1.43A9.5 9.5 0 0 0 20.93 14c-1.55-4.04-5.03-6.5-8.93-6.5-.92 0-1.81.14-2.64.4L7.67 6.2C9.02 6.07 10.47 6 12 6Z" />
												</svg>
											) : (
												<svg viewBox="0 0 24 24" className="conductor-signup-eye-icon" aria-hidden="true">
													<path d="M12 5c5 0 9.27 3.11 11 8-1.73 4.89-6 8-11 8s-9.27-3.11-11-8c1.73-4.89 6-8 11-8Zm0 2C8.1 7 4.62 9.46 3.07 13 4.62 16.54 8.1 19 12 19s7.38-2.46 8.93-6C19.38 9.46 15.9 7 12 7Zm0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" />
												</svg>
											)}
										</button>
									</div>
									{errors.confirmPassword && (
										<p className="conductor-signup-field-error">{errors.confirmPassword}</p>
									)}
								</div>
							</div>
						</div>

						<label className="conductor-signup-checkline" htmlFor="agree">
							<input
								id="agree"
								type="checkbox"
								checked={agree}
								onChange={handleAgreeChange}
							/>
							I confirm that this registration is only for Kuppi Conductor access.
						</label>
						{errors.agree && <p className="conductor-signup-field-error">{errors.agree}</p>}

						{message && <p className="conductor-signup-message">{message}</p>}

						{!passwordMatch && formData.confirmPassword && (
							<p className="conductor-signup-error">Password and confirm password do not match.</p>
						)}

						<button type="submit" className="conductor-signup-button">
							Create Conductor Account
						</button>

						<p className="conductor-signup-login-row">
							Already have an account? <Link to="/login">Log In</Link>
						</p>
					</form>
				</section>
			</div>
		</div>
	);
};

export default SignUp;
