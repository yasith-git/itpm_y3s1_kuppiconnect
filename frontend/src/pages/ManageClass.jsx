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
	{
		title: "Web Development Basics",
		time: "Saturday, 5:30 PM",
		platform: "Microsoft Teams",
		seats: "19/35",
		meetingLink: "https://teams.microsoft.com/l/meetup-join/webdev001",
		classDate: "2026-03-28",
		startTime: "17:30",
		endTime: "19:00",
		participants: "35",
	},
	{
		title: "Human Computer Interaction",
		time: "Sunday, 7:30 PM",
		platform: "Zoom",
		seats: "14/30",
		meetingLink: "https://zoom.us/j/456789123",
		classDate: "2026-03-29",
		startTime: "19:30",
		endTime: "21:00",
		participants: "30",
	},
	{
		title: "Cloud Computing Fundamentals",
		time: "Monday, 6:00 PM",
		platform: "Google Meet",
		seats: "27/45",
		meetingLink: "https://meet.google.com/abc-cloud-class",
		classDate: "2026-03-30",
		startTime: "18:00",
		endTime: "20:00",
		participants: "45",
	},
	{
		title: "Network Security Essentials",
		time: "Tuesday, 8:15 PM",
		platform: "Zoom",
		seats: "22/32",
		meetingLink: "https://zoom.us/j/112233445",
		classDate: "2026-03-31",
		startTime: "20:15",
		endTime: "21:45",
		participants: "32",
	},
	{
		title: "Data Structures and Algorithms",
		time: "Wednesday, 6:45 PM",
		platform: "Google Meet",
		seats: "26/40",
		meetingLink: "https://meet.google.com/dsa-class-001",
		classDate: "2026-04-01",
		startTime: "18:45",
		endTime: "20:15",
		participants: "40",
	},
	{
		title: "Mobile App Development",
		time: "Thursday, 7:15 PM",
		platform: "Microsoft Teams",
		seats: "18/28",
		meetingLink: "https://teams.microsoft.com/l/meetup-join/mobile-dev-001",
		classDate: "2026-04-02",
		startTime: "19:15",
		endTime: "20:45",
		participants: "28",
	},
	{
		title: "Operating Systems",
		time: "Friday, 6:00 PM",
		platform: "Zoom",
		seats: "21/33",
		meetingLink: "https://zoom.us/j/667788990",
		classDate: "2026-04-03",
		startTime: "18:00",
		endTime: "19:30",
		participants: "33",
	},
	{
		title: "Database Performance Tuning",
		time: "Saturday, 8:30 PM",
		platform: "Google Meet",
		seats: "15/24",
		meetingLink: "https://meet.google.com/db-tuning-008",
		classDate: "2026-04-04",
		startTime: "20:30",
		endTime: "22:00",
		participants: "24",
	},
	{
		title: "DevOps and CI/CD Basics",
		time: "Sunday, 5:45 PM",
		platform: "Zoom",
		seats: "29/38",
		meetingLink: "https://zoom.us/j/554433221",
		classDate: "2026-04-05",
		startTime: "17:45",
		endTime: "19:15",
		participants: "38",
	},
];

const escapeCsvValue = (value) => {
	if (value === null || value === undefined) {
		return "";
	}

	const stringValue = String(value);
	if (/[",\n]/.test(stringValue)) {
		return `"${stringValue.replace(/"/g, '""')}"`;
	}

	return stringValue;
};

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

	const handleDownloadClasses = () => {
		if (classes.length === 0) {
			alert("No class data available to download.");
			return;
		}

		const headers = [
			"Title",
			"Display Time",
			"Platform",
			"Seats",
			"Meeting Link",
			"Class Date",
			"Start Time",
			"End Time",
			"Expected Participants",
		];

		const rows = classes.map((classItem) => [
			classItem.title,
			classItem.time,
			classItem.platform,
			classItem.seats,
			classItem.meetingLink,
			classItem.classDate,
			classItem.startTime,
			classItem.endTime,
			classItem.participants,
		]);

		const csvContent = [
			headers.join(","),
			...rows.map((row) => row.map((cell) => escapeCsvValue(cell)).join(",")),
		].join("\n");

		const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		const datePart = new Date().toISOString().slice(0, 10);
		link.download = `classes_${datePart}.csv`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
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
					<div className="manage-class-head-actions">
						<button type="button" onClick={handleDownloadClasses}>Download Excel</button>
						<button type="button" onClick={() => navigate("/create-class")}>Create New Class</button>
					</div>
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
							<div className="manage-class-modal-head">
								<div>
									<h3>Update Class</h3>
									<p className="manage-class-modal-sub">Edit all details and save, or delete the class.</p>
								</div>
								<button
									type="button"
									className="manage-class-modal-close"
									onClick={handleCancelUpdate}
									aria-label="Close update modal"
								>
									<svg viewBox="0 0 24 24" aria-hidden="true">
										<path d="M18.3 5.71a1 1 0 0 0-1.42 0L12 10.59 7.12 5.7A1 1 0 1 0 5.7 7.13L10.6 12l-4.9 4.88a1 1 0 1 0 1.42 1.42L12 13.41l4.88 4.89a1 1 0 0 0 1.42-1.42L13.41 12l4.89-4.88a1 1 0 0 0 0-1.41Z" />
									</svg>
								</button>
							</div>

							<div className="manage-class-modal-tags" aria-label="Current class snapshot">
								<span>{selectedClass.title}</span>
								<span>{selectedClass.platform}</span>
								<span>Seats: {selectedClass.seats}</span>
							</div>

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
								<button type="button" className="manage-class-modal-btn danger" onClick={handleDeleteFromModal}>
									Delete Class
								</button>
								<div className="manage-class-modal-actions-right">
								<button type="button" className="manage-class-modal-btn secondary" onClick={handleCancelUpdate}>
									Cancel
								</button>
								<button type="button" className="manage-class-modal-btn primary" onClick={handleSaveUpdate}>
									Update Class
								</button>
								</div>
							</div>
						</div>
					</div>
				)}
			</section>
		</div>
	);
};

export default ManageClass;
