import { useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { NavLink } from "react-router-dom";
import "../styles/class_creation_scheduling/StudentRegistrations.css";

const registrations = [
	{
		id: 1,
		name: "Nethmi Perera",
		email: "nethmi.perera@gmail.com",
		phone: "+94 71 234 5678",
		module: "Database Systems",
		registeredOn: "2026-03-20",
		status: "Confirmed",
	},
	{
		id: 2,
		name: "Ishara Silva",
		email: "ishara.silva@gmail.com",
		phone: "+94 77 111 2233",
		module: "Object Oriented Programming",
		registeredOn: "2026-03-21",
		status: "Pending",
	},
	{
		id: 3,
		name: "Kavindu Jayasinghe",
		email: "kavindu.j@gmail.com",
		phone: "+94 76 900 1122",
		module: "Software Engineering",
		registeredOn: "2026-03-21",
		status: "Confirmed",
	},
	{
		id: 4,
		name: "Sanduni Fernando",
		email: "sanduni.f@gmail.com",
		phone: "+94 70 888 7788",
		module: "Web Development Basics",
		registeredOn: "2026-03-22",
		status: "Waitlisted",
	},
	{
		id: 5,
		name: "Dinuka Wijesinghe",
		email: "dinuka.w@gmail.com",
		phone: "+94 75 234 9981",
		module: "Database Systems",
		registeredOn: "2026-03-22",
		status: "Confirmed",
	},
	{
		id: 6,
		name: "Hasini Madushika",
		email: "hasini.m@gmail.com",
		phone: "+94 77 454 2288",
		module: "Software Engineering",
		registeredOn: "2026-03-22",
		status: "Pending",
	},
	{
		id: 7,
		name: "Ravindu Ekanayake",
		email: "ravindu.e@gmail.com",
		phone: "+94 78 565 4343",
		module: "Object Oriented Programming",
		registeredOn: "2026-03-23",
		status: "Confirmed",
	},
	{
		id: 8,
		name: "Sewmini Karunarathna",
		email: "sewmini.k@gmail.com",
		phone: "+94 71 678 8877",
		module: "Data Science Foundations",
		registeredOn: "2026-03-23",
		status: "Waitlisted",
	},
	{
		id: 9,
		name: "Vishmitha Gunasekara",
		email: "vishmitha.g@gmail.com",
		phone: "+94 76 445 9987",
		module: "Web Development Basics",
		registeredOn: "2026-03-23",
		status: "Pending",
	},
	{
		id: 10,
		name: "Tharindu Senanayake",
		email: "tharindu.s@gmail.com",
		phone: "+94 70 331 2266",
		module: "Network Security",
		registeredOn: "2026-03-23",
		status: "Confirmed",
	},
	{
		id: 11,
		name: "Yasara De Silva",
		email: "yasara.ds@gmail.com",
		phone: "+94 74 990 5571",
		module: "Cloud Computing",
		registeredOn: "2026-03-24",
		status: "Confirmed",
	},
	{
		id: 12,
		name: "Nadini Ranasinghe",
		email: "nadini.r@gmail.com",
		phone: "+94 77 124 6630",
		module: "Database Systems",
		registeredOn: "2026-03-24",
		status: "Pending",
	},
	{
		id: 13,
		name: "Pasan Jayawardena",
		email: "pasan.j@gmail.com",
		phone: "+94 72 240 1902",
		module: "Software Engineering",
		registeredOn: "2026-03-24",
		status: "Confirmed",
	},
	{
		id: 14,
		name: "Minoli Abeysekara",
		email: "minoli.a@gmail.com",
		phone: "+94 75 781 4489",
		module: "Human Computer Interaction",
		registeredOn: "2026-03-24",
		status: "Waitlisted",
	},
];

const StudentsRegistrations = () => {
	const [searchTerm, setSearchTerm] = useState("");

	const filteredRegistrations = useMemo(() => {
		const normalizedQuery = searchTerm.trim().toLowerCase();
		if (!normalizedQuery) {
			return registrations;
		}

		return registrations.filter((student) =>
			Object.values(student).some((value) => String(value).toLowerCase().includes(normalizedQuery))
		);
	}, [searchTerm]);

	const confirmedCount = filteredRegistrations.filter((student) => student.status === "Confirmed").length;
	const pendingCount = filteredRegistrations.filter((student) => student.status === "Pending").length;
	const waitlistedCount = filteredRegistrations.filter((student) => student.status === "Waitlisted").length;

	const handleExportPdf = () => {
		if (filteredRegistrations.length === 0) {
			alert("No registration data available to export.");
			return;
		}

		const doc = new jsPDF({ orientation: "landscape" });
		const today = new Date();
		const dateText = today.toISOString().slice(0, 10);

		doc.setFontSize(16);
		doc.text("Student Registrations", 14, 14);
		doc.setFontSize(10);
		doc.text(`Generated on: ${dateText}`, 14, 20);
		doc.text(`Total records: ${filteredRegistrations.length}`, 14, 25);

		autoTable(doc, {
			startY: 30,
			head: [["Name", "Email", "Phone", "Module", "Registered On", "Status"]],
			body: filteredRegistrations.map((student) => [
				student.name,
				student.email,
				student.phone,
				student.module,
				student.registeredOn,
				student.status,
			]),
			theme: "grid",
			headStyles: {
				fillColor: [15, 118, 110],
				textColor: [255, 255, 255],
				fontStyle: "bold",
			},
			styles: {
				fontSize: 9,
				cellPadding: 3,
			},
			alternateRowStyles: {
				fillColor: [240, 249, 255],
			},
		});

		doc.save(`student_registrations_${dateText}.pdf`);
	};

	return (
		<div className="student-registration-page">
			<div className="student-registration-glow student-registration-glow-one" aria-hidden="true" />
			<div className="student-registration-glow student-registration-glow-two" aria-hidden="true" />

			<nav className="student-registration-navbar" aria-label="Student registrations page navigation">
				<div className="student-registration-navbar-brand">Kuppi Conductor</div>
				<div className="student-registration-navbar-search-wrap">
					<input
						type="search"
						value={searchTerm}
						onChange={(event) => setSearchTerm(event.target.value)}
						placeholder="Search anything..."
						className="student-registration-search-input student-registration-navbar-search"
						aria-label="Search students"
					/>
				</div>
				<div className="student-registration-navbar-links">
					<NavLink to="/home" className={({ isActive }) => `student-registration-nav-link ${isActive ? "active" : ""}`}>
						Dashboard
					</NavLink>
					<button type="button" className="student-registration-export-btn" onClick={handleExportPdf}>
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path d="M12 3a1 1 0 0 1 1 1v8.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L11 12.59V4a1 1 0 0 1 1-1Zm-7 14a1 1 0 0 1 1 1v1h12v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z" />
						</svg>
						Export PDF
					</button>
				</div>
			</nav>

			<header className="student-registration-header">
				<p className="student-registration-kicker">Conductor Area</p>
				<h1>Student Registrations</h1>
				<p>View registered students and quickly monitor enrollment details for each class.</p>
			</header>

			<section className="student-registration-insights" aria-label="Registration overview">
				<article className="student-registration-insight-card total">
					<p>Total</p>
					<h3>{filteredRegistrations.length}</h3>
				</article>
				<article className="student-registration-insight-card confirmed">
					<p>Confirmed</p>
					<h3>{confirmedCount}</h3>
				</article>
				<article className="student-registration-insight-card pending">
					<p>Pending</p>
					<h3>{pendingCount}</h3>
				</article>
				<article className="student-registration-insight-card waitlisted">
					<p>Waitlisted</p>
					<h3>{waitlistedCount}</h3>
				</article>
			</section>

			<section className="student-registration-card">
				<div className="student-registration-card-head">
					<h2>Registered Students</h2>
					<span>{filteredRegistrations.length} students</span>
				</div>

				<div className="student-registration-table-wrap">
					<table className="student-registration-table">
						<thead>
							<tr>
								<th>Name</th>
								<th>Email</th>
								<th>Phone</th>
								<th>Module</th>
								<th>Registered On</th>
								<th>Status</th>
							</tr>
						</thead>
						<tbody>
							{filteredRegistrations.map((student) => (
								<tr key={student.id}>
									<td>
										<div className="student-registration-name-cell">
											<span className="student-registration-avatar" aria-hidden="true">
												{student.name.charAt(0)}
											</span>
											<span>{student.name}</span>
										</div>
									</td>
									<td>{student.email}</td>
									<td>{student.phone}</td>
									<td>{student.module}</td>
									<td>{student.registeredOn}</td>
									<td>
										<span className={`student-registration-status ${student.status.toLowerCase()}`}>
											{student.status}
										</span>
									</td>
								</tr>
							))}
							{filteredRegistrations.length === 0 && (
								<tr>
									<td colSpan={6} className="student-registration-empty-row">
										No matching students found.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	);
};

export default StudentsRegistrations;
