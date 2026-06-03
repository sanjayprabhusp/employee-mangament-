// src/routes/AppRoutes.jsx

import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import AddEmployee from "../pages/AddEmployee";
import EditEmployee from "../pages/EditEmployee";
import Departments from "../pages/Departments";
import Roles from "../pages/Roles";
import Attendance from "../pages/Attendance";
import Leaves from "../pages/Leaves";
import Payroll from "../pages/Payroll";
import Tasks from "../pages/Tasks";
import MyDashboard from "../pages/MyDashboard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/employees" element={<Employees />} />
      <Route path="/add-employee" element={<AddEmployee />} />
      <Route path="/edit-employee/:id" element={<EditEmployee />} />

      <Route path="/departments" element={<Departments />} />
      <Route path="/roles" element={<Roles />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/leaves" element={<Leaves />} />
      <Route path="/payroll" element={<Payroll />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/my-dashboard" element={<MyDashboard />} />
      <Route path="*" element={<Dashboard />} />
    </Routes>
  );
}