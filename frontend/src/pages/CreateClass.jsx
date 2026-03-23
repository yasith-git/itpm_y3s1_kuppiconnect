import { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/class_creation_scheduling/CreateClass.css";

const getTimeInMinutes = (timeLabel) => {
	if (!timeLabel || !timeLabel.includes(":")) {
		return NaN;
	}

	const [hoursText, minutesText] = timeLabel.split(":");
	const hours = Number(hoursText);
	const minutes = Number(minutesText);

	if (Number.isNaN(hours) || Number.isNaN(minutes)) {
		return NaN;
	}

	return hours * 60 + minutes;
};

const getCurrentTimeString = () => {
	const now = new Date();
	const hours = String(now.getHours()).padStart(2, "0");
	const minutes = String(now.getMinutes()).padStart(2, "0");
	return `${hours}:${minutes}`;
};

const CreateClass = () => {
	const [classDate, setClassDate] = useState("");
	const [startTime, setStartTime] = useState("");
	const [endTime, setEndTime] = useState("");
	const [formError, setFormError] = useState("");

	const today = useMemo(() => {
		const now = new Date();
		const year = now.getFullYear();
		const month = String(now.getMonth() + 1).padStart(2, "0");
		const date = String(now.getDate()).padStart(2, "0");
		return `${year}-${month}-${date}`;
	}, []);

	const isTodaySelected = classDate === today;
	const currentTime = getCurrentTimeString();
	const currentMinutes = getTimeInMinutes(currentTime);

	useEffect(() => {
		if (isTodaySelected && startTime && getTimeInMinutes(startTime) < currentMinutes) {
			setStartTime("");
		}
	}, [isTodaySelected, startTime, currentMinutes, currentTime]);

	useEffect(() => {
		if (!endTime) {
			return;
		}

		const endMinutes = getTimeInMinutes(endTime);

		if (isTodaySelected && endMinutes < currentMinutes) {
			setEndTime("");
			return;
		}

		if (startTime && endMinutes <= getTimeInMinutes(startTime)) {
			setEndTime("");
		}
	}, [isTodaySelected, startTime, endTime, currentMinutes, currentTime]);

	const handleSubmit = (event) => {
		event.preventDefault();
		setFormError("");

		if (classDate < today) {
			setFormError("Past dates are not allowed.");
			return;
		}

		if (!startTime || !endTime) {
			setFormError("Please select both start time and end time.");
			return;
		}

		if (isTodaySelected && getTimeInMinutes(startTime) < currentMinutes) {
			setFormError("Past start times are not allowed for today.");
			return;
		}

		if (getTimeInMinutes(endTime) <= getTimeInMinutes(startTime)) {
			setFormError("End time must be later than start time.");
			return;
		}

		const form = event.target;
		const moduleName = form.querySelector("#moduleName").value;
		const classPlace = form.querySelector("#classPlace").value;
		const description = form.querySelector("#description").value;
		const meetingLink = form.querySelector("#meetingLink").value;
		const participants = form.querySelector("#participants").value;

		const classData = {
			moduleName,
			classPlace,
			description,
			meetingLink,
			classDate,
			startTime,
			endTime,
			participants,
		};

		try {
			// TODO: Replace with actual API call
			// await createClassAPI(classData);

			alert(`✓ Class created successfully!\n\nModule: ${moduleName}\nDate: ${classDate}`);

			form.reset();
			setClassDate("");
			setStartTime("");
			setEndTime("");
		} catch (error) {
			alert("Failed to create class. Please try again.");
		}
	};

	return (
		<div className="create-class-page">
			<div className="create-class-ambient create-class-ambient-one" aria-hidden="true" />
			<div className="create-class-ambient create-class-ambient-two" aria-hidden="true" />

			<nav className="create-class-navbar" aria-label="Create class page navigation">
				<div className="create-class-navbar-brand">Kuppi Conductor</div>
				<div className="create-class-navbar-links">
					<NavLink to="/home" className={({ isActive }) => `create-class-nav-link ${isActive ? "active" : ""}`}>
						Dashboard
					</NavLink>
				</div>
			</nav>

			<header className="create-class-topbar">
				<div className="create-class-hero">
					<div>
						<p className="create-class-kicker">Conductor Area</p>
						<h1 className="create-class-title">Create Class</h1>
						<p className="create-class-subtitle">
							Launch a polished session in minutes. Set your module, schedule the ideal time,
							and invite students with confidence.
						</p>
					</div>
				</div>
			</header>

			<section className="create-class-content-card">
				<div className="create-class-content-head">
					<h2>Create a New Session</h2>
					<p>Fill in the details below and publish your next kuppi class.</p>
				</div>

				<form className="create-class-form" onSubmit={handleSubmit}>
					<div className="create-class-field-group">
						<label htmlFor="moduleName">Module Name</label>
						<input
							id="moduleName"
							type="text"
							placeholder="e.g. Database Systems"
							required
						/>
					</div>

					<div className="create-class-field-group">
						<label htmlFor="classPlace">Class Place</label>
						<input
							id="classPlace"
							type="text"
							placeholder="e.g. Zoom / Teams / Physical Hall"
							required
						/>
					</div>

					<div className="create-class-field-group">
						<label htmlFor="description">Description</label>
						<textarea
							id="description"
							placeholder="Add a short description about this class"
							rows={4}
							required
						/>
					</div>

					<div className="create-class-field-group">
						<label htmlFor="meetingLink">Zoom or Teams Link</label>
						<input
							id="meetingLink"
							type="url"
							placeholder="https://..."
							required
						/>
					</div>

					<div className="create-class-field-group">
						<label htmlFor="classDate">Class Date</label>
						<input
							id="classDate"
							type="date"
							min={today}
							value={classDate}
							onChange={(event) => setClassDate(event.target.value)}
							required
						/>
					</div>

					<div className="create-class-field-group">
						<label htmlFor="startTime">Class Time Range</label>
						<div className="create-class-time-range-selects">
							<div className="create-class-time-professional-box">
								<span className="create-class-time-label">Start</span>
								<input
									id="startTime"
									type="time"
									className="create-class-time-native"
									value={startTime}
									min={isTodaySelected ? currentTime : undefined}
									onChange={(event) => {
										setStartTime(event.target.value);
										setFormError("");
									}}
									required
								/>
							</div>
							<span className="create-class-time-divider" aria-hidden="true">
								to
							</span>

							<div className="create-class-time-professional-box">
								<span className="create-class-time-label">End</span>
								<input
									id="endTime"
									type="time"
									className="create-class-time-native"
									value={endTime}
									min={startTime || (isTodaySelected ? currentTime : undefined)}
									onChange={(event) => {
										setEndTime(event.target.value);
										setFormError("");
									}}
									required
								/>
							</div>
						</div>
					</div>

					<div className="create-class-field-group">
						<label htmlFor="participants">Expected Participants</label>
						<select id="participants" defaultValue="" required>
							<option value="" disabled>
								Select participant count
							</option>
							<option value="10">10 participants</option>
							<option value="20">20 participants</option>
							<option value="30">30 participants</option>
							<option value="40">40 participants</option>
							<option value="50">50 participants</option>
							<option value="75">75 participants</option>
							<option value="100">100 participants</option>
						</select>
					</div>

					{formError && <p className="create-class-form-error">{formError}</p>}

					<button type="submit" className="create-class-submit-btn">
						Create Kuppi Class
					</button>
				</form>
			</section>
		</div>
	);
};

export default CreateClass;
