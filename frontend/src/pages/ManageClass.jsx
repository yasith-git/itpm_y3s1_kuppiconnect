import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../styles/class_creation_scheduling/manageClass.css";

const initialClasses = [
	{
		title: "Database Systems",
		time: "Today, 6:30 PM",
		platform: "Zoom",
		seats: "24/30",
		meetingLink: "https://zoom.us/j/123456789",
		classDate: "2026-03-24",
		startTime: "18:30",
		endTime: "20:00",
		participants: "30",
	},
	{
		title: "Object Oriented Programming",
		time: "Tomorrow, 7:00 PM",
		platform: "Microsoft Teams",
		seats: "16/25",
		meetingLink: "https://teams.microsoft.com/l/meetup-join/abc123",
		classDate: "2026-03-25",
		startTime: "19:00",
		endTime: "20:30",
		participants: "25",
	},
	{
		title: "Software Engineering",
		time: "Friday, 8:00 PM",
		platform: "Zoom",
		seats: "31/40",
		meetingLink: "https://zoom.us/j/987654321",
		classDate: "2026-03-27",
		startTime: "20:00",
		endTime: "22:00",
		participants: "40",
	},
];

const ManageClass = () => {
	const navigate = useNavigate();
	const [classes, setClasses] = useState(initialClasses);
	const [editingIndex, setEditingIndex] = useState(null);
	const [isEditModalOpen, setIsEditModalOpen] = useState(false);
	const [editForm, setEditForm] = useState({
		title: "",
		time: "",
		platform: "",
		seats: "",
		meetingLink: "",
		classDate: "",
		startTime: "",
		endTime: "",
		participants: "",
	});

	const selectedClass = editingIndex !== null ? classes[editingIndex] : null;

	const handleDeleteClass = (classTitle) => {
		const isConfirmed = window.confirm(`Delete class: ${classTitle}?`);

		if (!isConfirmed) {
			return;
		}

		setClasses((prevClasses) => prevClasses.filter((item) => item.title !== classTitle));
	};

	const handleStartUpdate = (index, classItem) => {
		setEditingIndex(index);
		setEditForm({
			title: classItem.title || "",
			time: classItem.time || "",
			platform: classItem.platform || "",
			seats: classItem.seats || "",
			meetingLink: classItem.meetingLink || "",
			classDate: classItem.classDate || "",
			startTime: classItem.startTime || "",
			endTime: classItem.endTime || "",
			participants: classItem.participants || "",
		});
		setIsEditModalOpen(true);
	};

	const handleCancelUpdate = () => {
		setIsEditModalOpen(false);
		setEditingIndex(null);
		setEditForm({
			title: "",
			time: "",
			platform: "",
			seats: "",
			meetingLink: "",
			classDate: "",
			startTime: "",
			endTime: "",
			participants: "",
		});
	};

	const handleEditFieldChange = (field, value) => {
		setEditForm((prev) => ({ ...prev, [field]: value }));
	};

	const handleSaveUpdate = () => {
		if (editingIndex === null) {
			return;
		}

		const cleanedTitle = editForm.title.trim() || classes[editingIndex].title;
		const cleanedPlatform = editForm.platform.trim() || classes[editingIndex].platform;
		const cleanedParticipants = editForm.participants.trim() || classes[editingIndex].participants;
		const cleanedStart = editForm.startTime.trim();
		const cleanedEnd = editForm.endTime.trim();
		const cleanedDate = editForm.classDate.trim();
		const formattedTime = cleanedDate && cleanedStart && cleanedEnd
			? `${cleanedDate} | ${cleanedStart} - ${cleanedEnd}`
			: (editForm.time.trim() || classes[editingIndex].time);
		const seatsFromParticipants = cleanedParticipants ? `0/${cleanedParticipants}` : classes[editingIndex].seats;

		setClasses((prevClasses) =>
			prevClasses.map((item, itemIndex) => {
				if (itemIndex !== editingIndex) {
					return item;
				}

				return {
					...item,
					title: cleanedTitle,
					time: formattedTime,
					platform: cleanedPlatform,
					seats: editForm.seats.trim() || seatsFromParticipants,
					meetingLink: editForm.meetingLink.trim() || item.meetingLink,
					classDate: cleanedDate || item.classDate,
					startTime: cleanedStart || item.startTime,
					endTime: cleanedEnd || item.endTime,
					participants: cleanedParticipants || item.participants,
				};
			})
		);

		handleCancelUpdate();
	};

	const handleDeleteFromModal = () => {
		if (editingIndex === null) {
			return;
		}

		const deletingTitle = classes[editingIndex]?.title || "this class";
		const isConfirmed = window.confirm(`Delete class: ${deletingTitle}?`);

		if (!isConfirmed) {
			return;
		}

		setClasses((prevClasses) => prevClasses.filter((_, index) => index !== editingIndex));
		handleCancelUpdate();
	};

	return (
		<div className="manage-class-page">
			<div className="manage-class-glow manage-class-glow-one" aria-hidden="true" />
			<div className="manage-class-glow manage-class-glow-two" aria-hidden="true" />

			<nav className="manage-class-navbar" aria-label="Manage class page navigation">
				<div className="manage-class-navbar-brand">Kuppi Conductor</div>
				<div className="manage-class-navbar-links">
					<NavLink to="/home" className={({ isActive }) => `manage-class-nav-link ${isActive ? "active" : ""}`}>
						Dashboard
					</NavLink>
					<NavLink to="/create-class" className={({ isActive }) => `manage-class-nav-link ${isActive ? "active" : ""}`}>
						Create Class
					</NavLink>
					<NavLink to="/student-registrations" className={({ isActive }) => `manage-class-nav-link ${isActive ? "active" : ""}`}>
						Student Registrations
					</NavLink>
				</div>
			</nav>

			<header className="manage-class-topbar">
				<div>
					<p className="manage-class-kicker">Conductor Area</p>
					<h1 className="manage-class-title">Manage Classes</h1>
					<p className="manage-class-subtitle">
						Review all upcoming sessions, adjust capacity, and keep every class perfectly organized.
					</p>
				</div>
			</header>

			<section className="manage-class-shell">
				<div className="manage-class-shell-head">
					<h2>Upcoming Sessions</h2>
					<button type="button" onClick={() => navigate("/create-class")}>Create New Class</button>
				</div>

				<div className="manage-class-list">
					{classes.map((item, index) => (
						<article
							key={`${item.title}-${index}`}
							className="manage-class-card"
							style={{ "--delay": `${index * 90}ms` }}
						>
							<div className="manage-class-card-content">
								<p className="manage-class-time">{item.time}</p>
								<h3>{item.title}</h3>
								<p className="manage-class-meta">{item.platform} | Seats: {item.seats}</p>
							</div>
							<div className="manage-class-actions">
								<button
									type="button"
									className="manage-class-action-btn edit"
									onClick={() => handleStartUpdate(index, item)}
									aria-label={`Update ${item.title}`}
									title="Update class"
								>
									<svg viewBox="0 0 24 24" aria-hidden="true">
										<path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25Zm2.92 2.33H5v-.92l9.06-9.06.92.92L5.92 19.58ZM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.13 1.13 3.75 3.75 1.13-1.13Z" />
									</svg>
								</button>
								<button
									type="button"
									className="manage-class-action-btn delete"
									onClick={() => handleDeleteClass(item.title)}
									aria-label={`Delete ${item.title}`}
									title="Delete class"
								>
									<svg viewBox="0 0 24 24" aria-hidden="true">
										<path d="M9 3h6l1 1h4v2H4V4h4l1-1Zm1 6h2v9h-2V9Zm4 0h2v9h-2V9ZM6 9h2v9H6V9Zm1 12h10a2 2 0 0 0 2-2V7H5v12a2 2 0 0 0 2 2Z" />
									</svg>
								</button>
							</div>
						</article>
					))}
					{classes.length === 0 && (
						<p className="manage-class-empty">No classes available. Create a new class to get started.</p>
					)}
				</div>

				{isEditModalOpen && selectedClass && (
					<div className="manage-class-modal-backdrop" onClick={handleCancelUpdate}>
						<div className="manage-class-modal-sheet" onClick={(event) => event.stopPropagation()}>
							<h3>Update Class</h3>
							<p className="manage-class-modal-sub">Edit all details and save, or delete the class.</p>

							<div className="manage-class-modal-form">
								<label htmlFor="manageEditTitle">Module Name</label>
								<input
									id="manageEditTitle"
									type="text"
									value={editForm.title}
									onChange={(event) => handleEditFieldChange("title", event.target.value)}
								/>

								<label htmlFor="manageMeetingLink">Meeting Link</label>
								<input
									id="manageMeetingLink"
									type="url"
									value={editForm.meetingLink}
									onChange={(event) => handleEditFieldChange("meetingLink", event.target.value)}
								/>

								<div className="manage-class-modal-grid">
									<div>
										<label htmlFor="manageClassDate">Class Date</label>
										<input
											id="manageClassDate"
											type="date"
											value={editForm.classDate}
											onChange={(event) => handleEditFieldChange("classDate", event.target.value)}
										/>
									</div>
									<div>
										<label htmlFor="managePlatform">Platform</label>
										<input
											id="managePlatform"
									type="text"
											value={editForm.platform}
											onChange={(event) => handleEditFieldChange("platform", event.target.value)}
										/>
									</div>
								</div>

								<div className="manage-class-modal-grid">
									<div>
										<label htmlFor="manageStartTime">Start Time</label>
										<input
											id="manageStartTime"
											type="time"
											value={editForm.startTime}
											onChange={(event) => handleEditFieldChange("startTime", event.target.value)}
										/>
									</div>
									<div>
										<label htmlFor="manageEndTime">End Time</label>
										<input
											id="manageEndTime"
											type="time"
											value={editForm.endTime}
											onChange={(event) => handleEditFieldChange("endTime", event.target.value)}
										/>
									</div>
								</div>

								<div className="manage-class-modal-grid">
									<div>
										<label htmlFor="manageParticipants">Expected Participants</label>
										<input
											id="manageParticipants"
											type="number"
											min="1"
											value={editForm.participants}
											onChange={(event) => handleEditFieldChange("participants", event.target.value)}
										/>
									</div>
									<div>
										<label htmlFor="manageSeats">Current Seats</label>
										<input
											id="manageSeats"
											type="text"
											value={editForm.seats}
											onChange={(event) => handleEditFieldChange("seats", event.target.value)}
											placeholder="e.g. 24/30"
										/>
									</div>
								</div>

								<label htmlFor="manageDisplayTime">Display Time (Optional)</label>
								<input
									id="manageDisplayTime"
									type="text"
									value={editForm.time}
									onChange={(event) => handleEditFieldChange("time", event.target.value)}
									placeholder="e.g. Today, 6:30 PM"
								/>

								<p className="manage-class-modal-meta">Current: {selectedClass.platform} | Seats: {selectedClass.seats}</p>
							</div>

							<div className="manage-class-modal-actions">
								<button type="button" className="manage-class-modal-btn secondary" onClick={handleCancelUpdate}>
									Cancel
								</button>
								<button type="button" className="manage-class-modal-btn primary" onClick={handleSaveUpdate}>
									Save Changes
								</button>
							</div>
						</div>
					</div>
				)}
			</section>
		</div>
	);
};

export default ManageClass;
