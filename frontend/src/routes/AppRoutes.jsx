import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import CreateClass from "../pages/CreateClass";
import ManageClass from "../pages/ManageClass";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import Schedule from "../pages/Schedule";
import StudentsRegistrations from "../pages/StudentsRegistrations";
import Profile from "../pages/Profile";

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
