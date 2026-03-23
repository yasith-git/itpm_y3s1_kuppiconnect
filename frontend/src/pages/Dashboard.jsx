import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/class_creation_scheduling/Dashboard.css";

const upcomingClasses = [
	{
		title: "Database Systems",
		time: "Today, 6:30 PM",
		capacity: "24/30 seats",
		platform: "Zoom",
	},
	{
		title: "Object Oriented Programming",
		time: "Tomorrow, 7:00 PM",
		capacity: "16/25 seats",
		platform: "Microsoft Teams",
	},
	{
		title: "Software Engineering",
		time: "Friday, 8:00 PM",
		capacity: "31/40 seats",
		platform: "Zoom",
	},
	{
		title: "Advanced Java Programming",
		time: "Saturday, 5:30 PM",
		capacity: "22/30 seats",
		platform: "Google Meet",
	},
	{
		title: "React Frontend Essentials",
		time: "Sunday, 7:15 PM",
		capacity: "18/28 seats",
		platform: "Zoom",
	},
];

const functionMenu = [
	"Create Class",
	"Manage Classes",
	"Student Registrations",
	"Announcements",
	"Materials Upload",
	"Profile",
];

const parseCapacityNumber = (capacityText) => {
	if (!capacityText || typeof capacityText !== "string") {
		return 0;
	}

	const [currentSeats] = capacityText.split("/");
	const parsed = Number(currentSeats);
	return Number.isNaN(parsed) ? 0 : parsed;
};

const getStoredConductorsCount = () => {
	const listKeys = ["kuppiConductors", "kuppiConductorAccounts"];

	for (const key of listKeys) {
		const rawValue = localStorage.getItem(key);
		if (!rawValue) {
			continue;
		}

		try {
			const parsed = JSON.parse(rawValue);
			if (Array.isArray(parsed)) {
				return parsed.length;
			}
		} catch {
			// Ignore invalid JSON and continue to next key.
		}
	}

	return localStorage.getItem("kuppiConductorAccount") ? 1 : 0;
};

const getStoredClasses = () => {
	const rawValue = localStorage.getItem("kuppiClasses");
	if (!rawValue) {
		return [];
	}

	try {
		const parsed = JSON.parse(rawValue);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
};

const Dashboard = () => {
	const navigate = useNavigate();
	const [stats, setStats] = useState({
		totalConductors: 0,
		totalClasses: 0,
		avgStudentsPerClass: 0,
		totalStudents: 0,
	});

	const fallbackStats = useMemo(() => {
		const storedClasses = getStoredClasses();
		const classesSource = storedClasses.length > 0 ? storedClasses : upcomingClasses;

		const totalStudents = classesSource.reduce((sum, classItem) => {
			if (typeof classItem?.participants === "number") {
				return sum + classItem.participants;
			}

			if (typeof classItem?.participants === "string") {
				const participantCount = Number(classItem.participants);
				return sum + (Number.isNaN(participantCount) ? 0 : participantCount);
			}

			return sum + parseCapacityNumber(classItem?.capacity);
		}, 0);

		const totalClasses = classesSource.length;
		const average = totalClasses > 0 ? Math.round(totalStudents / totalClasses) : 0;

		return {
			totalConductors: getStoredConductorsCount(),
			totalClasses,
			avgStudentsPerClass: average,
			totalStudents,
		};
	}, []);

	useEffect(() => {
		let isMounted = true;

		const loadStats = async () => {
			setStats(fallbackStats);

			try {
				const { data } = await api.get("/dashboard/summary");
				if (!isMounted || !data || typeof data !== "object") {
					return;
				}

				setStats({
					totalConductors: Number(data.totalConductors ?? fallbackStats.totalConductors),
					totalClasses: Number(data.totalClasses ?? fallbackStats.totalClasses),
					avgStudentsPerClass: Number(data.avgStudentsPerClass ?? fallbackStats.avgStudentsPerClass),
					totalStudents: Number(data.totalStudents ?? fallbackStats.totalStudents),
				});
			} catch {
				if (isMounted) {
					setStats(fallbackStats);
				}
			}
		};

		loadStats();

		return () => {
			isMounted = false;
		};
	}, [fallbackStats]);

	const handleFunctionClick = (item) => {
		if (item === "Create Class") {
			navigate("/create-class");
			return;
		}

		if (item === "Manage Classes") {
			navigate("/manage-classes");
			return;
		}

		if (item === "Student Registrations") {
			navigate("/student-registrations");
			return;
		}

		if (item === "Profile") {
			navigate("/profile");
		}
	};

	return (
		<div className="conductor-home-wrapper">
			<div className="conductor-home-glow conductor-home-glow-one" />
			<div className="conductor-home-glow conductor-home-glow-two" />

			<header className="conductor-home-topbar">
				<div>
					<p className="conductor-home-kicker">Dashboard</p>
					<h1 className="conductor-home-brand">Conductor Dashboard</h1>
				</div>
				<nav className="conductor-home-nav">
					<Link to="/login">Log Out</Link>
				</nav>
			</header>

			<div className="conductor-home-main-grid">
				<aside className="conductor-home-sidebar">
					<div className="conductor-home-sidebar-brand-wrap">
						<p className="conductor-home-kicker">Welcome</p>
						<h1 className="conductor-home-sidebar-brand">KuppiConnect</h1>
					</div>
					<p className="conductor-home-sidebar-title">Functions</p>
					<div className="conductor-home-sidebar-list">
						{functionMenu.map((item, index) => (
							<button
								type="button"
								key={item}
								className={`conductor-home-sidebar-item${index === 0 ? " active" : ""}`}
								onClick={() => handleFunctionClick(item)}
							>
								{item}
							</button>
						))}
					</div>
				</aside>

				<div>

					<section className="conductor-home-hero">
						<div className="conductor-home-hero-left">
							<h2>Build Better Kuppi Sessions</h2>
							<p>
								Plan your classes, track student demand, and run high-impact learning sessions from a
								single dashboard.
							</p>
							<div className="conductor-home-hero-actions">
								<button type="button" className="conductor-home-primary-btn" onClick={() => navigate("/create-class")}>
									Create New Class
								</button>
								<button type="button" className="conductor-home-secondary-btn" onClick={() => navigate("/student-registrations")}>
									View Registrations
								</button>
							</div>
						</div>

						<div className="conductor-home-stats-grid">
							<div className="conductor-home-stat-card">
								<p>Total Conductors</p>
								<h3>{stats.totalConductors}</h3>
							</div>
							<div className="conductor-home-stat-card">
								<p>Total Classes</p>
								<h3>{stats.totalClasses}</h3>
							</div>
							<div className="conductor-home-stat-card">
								<p>Total Students</p>
								<h3>{stats.totalStudents}</h3>
							</div>
						</div>
					</section>

					<section className="conductor-home-classes-section">
						<div className="conductor-home-section-head">
							<h3>Upcoming Classes</h3>
						</div>

						<div className="conductor-home-class-list">
							{upcomingClasses.map((item) => (
								<article key={item.title} className="conductor-home-class-card">
									<div>
										<p className="conductor-home-class-time">{item.time}</p>
										<h4>{item.title}</h4>
										<p className="conductor-home-class-meta">
											{item.platform} • {item.capacity}
										</p>
									</div>
									<button type="button">Open</button>
								</article>
							))}
						</div>
					</section>
					</div>
			</div>
		</div>
	);
};

export default Dashboard;
