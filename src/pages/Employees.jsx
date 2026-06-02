import { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "https://company-shaping-explode.ngrok-free.dev",
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
});

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/employees/");

      console.log("REAL API DATA:", response.data);

      setEmployees(
        Array.isArray(response.data)
          ? response.data
          : []
      );

    } catch (err) {
      console.error("API ERROR:", err);

      const message =
        err.response?.data?.detail ||
        err.response?.data ||
        err.message ||
        "Failed to fetch backend data";

      setError(message);

      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            Employees
          </h1>

          <button
            onClick={fetchEmployees}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Refresh
          </button>
        </div>

        {loading && (
          <p className="text-xl text-gray-600">
            Loading...
          </p>
        )}

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-5">
            {error}
          </div>
        )}

        {!loading && employees.length === 0 && !error && (
          <div className="text-gray-600 text-lg">
            No employees found.
          </div>
        )}

        {!loading && employees.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {employees.map((emp) => (
              <div
                key={emp.id}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
              >
                <h2 className="text-2xl font-bold text-blue-600">
                  {emp.name}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  ID: {emp.employee_id}
                </p>

                <p className="mt-2 text-gray-700">
                  📧 {emp.email}
                </p>

                <p className="text-gray-700">
                  📱 {emp.phone}
                </p>

                <p className="mt-2 font-semibold">
                  💼 {emp.designation}
                </p>

                <p className="text-gray-700">
                  🏢 {emp.department}
                </p>

                <p className="text-gray-700">
                  👤 {emp.role ?? "Not assigned"}
                </p>

                <p className="text-green-600 font-bold text-lg mt-3">
                  ₹ {emp.salary}
                </p>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}