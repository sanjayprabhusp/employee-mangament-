import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import Departments from "../pages/Departments";
import Attendance from "../pages/Attendance";
import Payroll from "../pages/Payroll";
import Tasks from "../pages/Tasks";
import Product from "../pages/Product";

import Login from "../pages/Login";
import Register from "../pages/Register";
import About from "../pages/About";

export default function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route
          path="/employees"
          element={<Employees />}
        />

        <Route
          path="/departments"
          element={<Departments />}
        />

        <Route
          path="/attendance"
          element={<Attendance />}
        />

        <Route
          path="/payroll"
          element={<Payroll />}
        />

        <Route
          path="/tasks"
          element={<Tasks />}
        />

        <Route
          path="/product"
          element={<Product />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

    </BrowserRouter>
  );
}