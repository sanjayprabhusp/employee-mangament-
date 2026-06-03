import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { motion } from "framer-motion";
import { 
  FiUserPlus, FiRefreshCw, FiSearch, FiFilter, 
  FiMail, FiPhone, FiMapPin, FiEdit2, FiTrash2 
} from "react-icons/fi";

export default function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Search & Filter state
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/employees/");
      // The API returns { status: "success", count: X, data: [...] }
      if (response.data && response.data.status === "success") {
        setEmployees(Array.isArray(response.data.data) ? response.data.data : []);
      } else {
        setEmployees([]);
        setError("Invalid response format received from backend");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || err.message || "Failed to load employees");
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to remove this employee profile?")) return;
    try {
      await api.delete(`/employee/${id}/`);
      alert("Employee profile successfully removed");
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || err.message || "Failed to delete employee");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Filtered employees
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = 
      emp.name?.toLowerCase().includes(search.toLowerCase()) ||
      emp.employee_id?.toLowerCase().includes(search.toLowerCase()) ||
      emp.designation?.toLowerCase().includes(search.toLowerCase()) ||
      emp.email?.toLowerCase().includes(search.toLowerCase());
      
    const matchesDept = deptFilter === "" || emp.department === deptFilter;
    const matchesStatus = statusFilter === "" || emp.status === statusFilter;

    return matchesSearch && matchesDept && matchesStatus;
  });

  // Extract unique departments for filter dropdown
  const uniqueDepts = [...new Set(employees.map(emp => emp.department).filter(Boolean))];

  return (
    <div className="space-y-6 pb-16">
      {/* Header Panel */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 backdrop-blur-xl bg-white/10 p-6 rounded-2xl border border-white/15 shadow-lg"
      >
        <div>
          <h2 className="text-xl font-bold text-white">Employee Workspace Directory</h2>
          <p className="text-xs text-white/50 mt-1">Review onboarding profiles, active roles, and compensation</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/add-employee")}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition shadow-lg shadow-indigo-500/25"
          >
            <FiUserPlus className="w-4 h-4" />
            <span>Add Employee</span>
          </button>
          <button
            onClick={fetchEmployees}
            disabled={loading}
            className="flex items-center gap-2 backdrop-blur-sm bg-white/10 hover:bg-white/15 border border-white/15 text-white/80 px-4 py-2.5 rounded-xl font-semibold text-sm transition"
          >
            <FiRefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>
      </motion.div>

      {/* Filter and Search Panel */}
      <motion.div 
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 backdrop-blur-xl bg-white/5 p-5 rounded-2xl border border-white/10"
      >
        {/* Search */}
        <div className="relative md:col-span-2">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/30">
            <FiSearch className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Search by name, ID, designation, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400/40 transition-all text-white placeholder-white/30"
          />
        </div>

        {/* Department Filter */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/30">
            <FiFilter className="w-4 h-4" />
          </span>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400/40 transition-all text-white/80 appearance-none cursor-pointer"
          >
            <option value="" className="bg-slate-900">All Departments</option>
            {uniqueDepts.map(dept => (
              <option key={dept} value={dept} className="bg-slate-900">{dept}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/30">
            <FiFilter className="w-4 h-4" />
          </span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400/40 transition-all text-white/80 appearance-none cursor-pointer"
          >
            <option value="" className="bg-slate-900">All Statuses</option>
            <option value="Active" className="bg-slate-900">Active</option>
            <option value="Inactive" className="bg-slate-900">Inactive</option>
          </select>
        </div>
      </motion.div>

      {/* Main content body */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => (
            <div key={n} className="h-64 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl animate-pulse p-6 space-y-4">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-white/10 rounded-full" />
                <div className="space-y-2 flex-grow">
                  <div className="h-4 bg-white/10 rounded w-2/3" />
                  <div className="h-3 bg-white/10 rounded w-1/2" />
                </div>
              </div>
              <div className="space-y-2 py-4">
                <div className="h-3 bg-white/5 rounded w-5/6" />
                <div className="h-3 bg-white/5 rounded w-4/5" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-6 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-2xl text-center font-semibold backdrop-blur-xl">
          {error}
        </div>
      ) : filteredEmployees.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 p-12 rounded-2xl border border-white/10 text-center text-white/40 font-medium">
          No employees matching search criteria found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((employee, idx) => (
            <motion.div
              key={employee.id || idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.4) }}
              className="backdrop-blur-xl bg-white/[0.07] p-6 rounded-2xl border border-white/10 hover:bg-white/[0.12] hover:border-white/20 transition duration-300 flex flex-col justify-between group"
            >
              {/* Card top */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 border border-indigo-400/30 text-indigo-300 flex items-center justify-center font-bold text-sm backdrop-blur-sm">
                      {employee.name?.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">{employee.name}</h3>
                      <span className="text-xs text-indigo-300 font-bold bg-indigo-500/15 border border-indigo-400/20 px-2 py-0.5 rounded-md mt-1 inline-block">
                        {employee.employee_id || `ID: #${employee.id}`}
                      </span>
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                    employee.status === "Active"
                      ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                      : "bg-white/5 border-white/15 text-white/50"
                  }`}>
                    {employee.status || "Active"}
                  </span>
                </div>

                <div className="border-t border-white/10 pt-4 space-y-2 text-sm text-white/60">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white/80">Role:</span>
                    <span>{employee.designation}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white/80">Dept:</span>
                    <span>{employee.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white/80">Compensation:</span>
                    <span className="font-semibold text-white/80">
                      {employee.salary ? `₹${Number(employee.salary).toLocaleString("en-IN")}` : "N/A"}
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-3 space-y-1.5 text-xs text-white/40 font-medium">
                  {employee.email && (
                    <div className="flex items-center gap-2">
                      <FiMail className="w-3.5 h-3.5" />
                      <span className="truncate">{employee.email}</span>
                    </div>
                  )}
                  {employee.phone && (
                    <div className="flex items-center gap-2">
                      <FiPhone className="w-3.5 h-3.5" />
                      <span>{employee.phone}</span>
                    </div>
                  )}
                  {employee.address && (
                    <div className="flex items-center gap-2">
                      <FiMapPin className="w-3.5 h-3.5" />
                      <span className="truncate">{employee.address}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card actions */}
              <div className="flex gap-2 border-t border-white/10 pt-4 mt-6">
                <button
                  onClick={() => navigate(`/edit-employee/${employee.id}`)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-white/70 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <FiEdit2 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
                <button
                  onClick={() => deleteEmployee(employee.id)}
                  className="flex items-center justify-center p-2 rounded-xl text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 hover:text-rose-300 transition-colors border border-rose-500/20"
                  title="Remove employee record"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}