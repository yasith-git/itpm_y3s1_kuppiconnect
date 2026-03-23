import { useEffect } from "react";

const Notification = ({ type = "success", message, onClose, duration = 4000 }) => {
	useEffect(() => {
		if (duration > 0) {
			const timer = setTimeout(onClose, duration);
			return () => clearTimeout(timer);
		}
	}, [duration, onClose]);

	return (
		<div className={`notification notification-${type}`} role="alert">
			<div className="notification-content">
				<svg className="notification-icon" viewBox="0 0 24 24" aria-hidden="true">
					{type === "success" && (
						<path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
					)}
					{type === "error" && (
						<path d="M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4z" />
					)}
				</svg>
				<span className="notification-message">{message}</span>
			</div>
			<button 
				className="notification-close" 
				onClick={onClose}
				aria-label="Close notification"
				type="button"
			>
				×
			</button>
		</div>
	);
};

export default Notification;
