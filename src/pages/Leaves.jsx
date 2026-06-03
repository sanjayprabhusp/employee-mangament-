import { useState, useEffect } from "react";
import api from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiCalendar, FiCheck, FiX, FiAlertCircle } from "react-icons/fi";

export default function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [userRole, setUserRole] = useState(() => localStorage.getItem("user_role") || "admin");

  // Form State
  const [empId, setEmpId] = useState("");
  const [leaveType, setLeaveType] = useState("Casual Leave");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Sync user role changes
  useEffect(() => {
    const handleStorageChange = () => {
      setUserRole(localStorage.getItem("user_role") || "admin");
    };
    window.addEventListener("storage", handleStorageChange);
    // Listen for custom event or simple polling
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      setError("");
      
      const [leavesRes, empRes] = await Promise.all([
        api.get("/leaves/"),
        api.get("/employees/")
      ]);

      if (leavesRes.data?.status === "success") {
        setLeaves(leavesRes.data.data);
      }
      if (empRes.data?.status === "success") {
        setEmployees(empRes.data.data);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch leaves register logs from backend");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const calculateDays = (start, end) => {
    if (!start || !end) return 1;
    const sDate = new Date(start);
    const eDate = new Date(end);
    const diffTime = Math.abs(eDate - sDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return isNaN(diffDays) ? 1 : diffDays;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!empId) {
      alert("Please select your employee identity");
      return;
    }
    setSubmitting(true);
    try {
      const days = calculateDays(fromDate, toDate);
      const payload = {
        employee_id: parseInt(empId),
        leave_type: leaveType,
        from_date: fromDate,
        to_date: toDate,
        number_of_days: days,
        reason
      };

      const response = await api.post("/leaves/", payload);
      if (response.status === 201 || response.data?.status === "success") {
        alert("Leave request submitted successfully!");
        setEmpId("");
        setReason("");
        setFromDate("");
        setToDate("");
        setShowAddForm(false);
        fetchLeaves();
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to file leave application.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAction = async (id, action) => {
    try {
      // In django, it has endpoints like: leave/<id>/approve/ or leave/<id>/reject/
      // Try sending a POST, if it fails because of Method Not Allowed, fallback to a GET request
      const endpoint = `/leave/${id}/${action}/`;
      try {
        await api.post(endpoint);
      } catch (err) {
        if (err.response?.status === 405 || err.message?.includes("405")) {
          // Fallback to GET
          await api.get(endpoint);
        } else {
          throw err;
        }
      }
      alert(`Leave request successfully ${action}d!`);
      fetchLeaves();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || `Failed to ${action} leave request.`);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Leaves & Time-Off Register</h2>
          <p className="text-xs text-slate-500 mt-1">
            {userRole === "admin" 
              ? "Review pending applications and authorize leave allowances"
              : "Submit leave applications and monitor approval statuses"
            }
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition shadow-lg shadow-indigo-600/10 self-start sm:self-auto"
        >
          <FiPlus className="w-4 h-4" />
          <span>Apply for Leave</span>
        </button>
      </div>

      {/* Apply Leave Form Drawer */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm overflow-hidden"
          >
            <h3 className="text-lg font-bold text-slate-900 mb-4">Submit Leave Request</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
              {/* Employee */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Applying Employee *</label>
                <select
                  required
                  value={empId}
                  onChange={(e) => setEmpId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 cursor-pointer"
                >
                  <option value="">Select Identity</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name} ({emp.employee_id})</option>
                  ))}
                </select>
              </div>

              {/* Leave Type */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Leave Type *</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 cursor-pointer"
                >
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Paid Leave">Paid Leave</option>
                  <option value="On Duty">On Duty</option>
                </select>
              </div>

              {/* Reason */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Reason *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Medical checkup"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              {/* From Date */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Start Date *</label>
                <input
                  type="date"
                  required
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              {/* To Date */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">End Date *</label>
                <input
                  type="date"
                  required
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              <div className="md:col-span-3 flex justify-end gap-3 mt-4 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl font-semibold text-sm transition hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Apply"}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Leave request card listing */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map(n => (
            <div key={n} className="h-44 bg-slate-50 border rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl text-center font-semibold">
          {error}
        </div>
      ) : leaves.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-500 font-medium">
          No leaves history filed.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {leaves.map((item, idx) => (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-xs">
                      {item.employee?.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-base">{item.employee}</h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">{item.leave_type}</p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                    item.status === "Approved"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                      : item.status === "Rejected"
                      ? "bg-rose-50 border-rose-200 text-rose-700"
                      : "bg-amber-50 border-amber-200 text-amber-700"
                  }`}>
                    {item.status}
                  </span>
                </div>

                <div className="border-t border-slate-100 pt-4 space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <FiCalendar className="w-4 h-4 text-slate-400" />
                    <span>
                      {new Date(item.from_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                      {" - "}
                      {new Date(item.to_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                    </span>
                    <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-md font-bold text-slate-500">
                      {item.number_of_days} {item.number_of_days === 1 ? "day" : "days"}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs italic bg-slate-50 p-2.5 rounded-xl mt-2 border border-slate-100">
                    "{item.reason}"
                  </p>
                </div>
              </div>

              {/* Authorize buttons for admins */}
              {userRole === "admin" && item.status === "Pending" && (
                <div className="flex gap-2 border-t border-slate-100 pt-4 mt-6">
                  <button
                    onClick={() => handleAction(item.id, "approve")}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl border border-emerald-200 transition"
                  >
                    <FiCheck className="w-4 h-4" />
                    <span>Approve Request</span>
                  </button>
                  <button
                    onClick={() => handleAction(item.id, "reject")}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-xl border border-rose-200 transition"
                  >
                    <FiX className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
