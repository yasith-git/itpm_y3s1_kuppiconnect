import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Bhanuka_jsx_files/Dashboard";
import CreateClass from "../pages/Bhanuka_jsx_files/CreateClass";
import ManageClass from "../pages/Bhanuka_jsx_files/ManageClass";
import Login from "../pages/Bhanuka_jsx_files/Login";
import SignUp from "../pages/Bhanuka_jsx_files/SignUp";
import Schedule from "../pages/Bhanuka_jsx_files/Schedule";
import StudentsRegistrations from "../pages/Bhanuka_jsx_files/StudentsRegistrations";
import Profile from "../pages/Bhanuka_jsx_files/Profile";

const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/login" replace />} />
			<Route path="/login" element={<Login />} />
			<Route path="/signup" element={<SignUp />} />
			<Route path="/home" element={<Dashboard />} />
			<Route path="/create-class" element={<CreateClass />} />
			<Route path="/manage-classes" element={<ManageClass />} />
			<Route path="/schedule" element={<Schedule />} />
			<Route path="/student-registrations" element={<StudentsRegistrations />} />
			<Route path="/profile" element={<Profile />} />
			<Route path="*" element={<Navigate to="/login" replace />} />
		</Routes>
	);
};

export default AppRoutes;

