import { useState, useEffect } from "react";
import api from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { FiCalendar, FiClock, FiPlus, FiAlertCircle, FiCheck, FiUserCheck } from "react-icons/fi";

export default function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // Form State
  const [empId, setEmpId] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [status, setStatus] = useState("Present");
  const [checkIn, setCheckIn] = useState("09:00");
  const [checkOut, setCheckOut] = useState("18:00");
  const [remarks, setRemarks] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError("");
      
      const [attRes, empRes] = await Promise.all([
        api.get("/attendance/"),
        api.get("/employees/")
      ]);

      if (attRes.data?.status === "success") {
        setAttendance(attRes.data.data);
      }
      if (empRes.data?.status === "success") {
        setEmployees(empRes.data.data);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to sync attendance logs from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!empId) {
      alert("Please select an employee first");
      return;
    }
    setSubmitting(true);
    try {
      // Backend expects employee_id (number/integer relation) or employee string name?
      // Looking at GET: {"employee_id": 3, "employee": "Kumar", ...}
      // Usually POST expects the relation field, "employee_id".
      const payload = {
        employee_id: parseInt(empId),
        date,
        status,
        check_in: checkIn ? `${checkIn}:00` : null,
        check_out: checkOut ? `${checkOut}:00` : null,
        remarks: remarks || null
      };

      const response = await api.post("/attendance/", payload);
      if (response.status === 201 || response.data?.status === "success") {
        alert("Attendance record logged successfully!");
        setEmpId("");
        setRemarks("");
        setShowAddForm(false);
        fetchAttendance();
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to submit attendance log.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Attendance Register</h2>
          <p className="text-xs text-slate-500 mt-1">Review check-in timestamps, working durations, and leaves</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition shadow-lg shadow-indigo-600/10 self-start sm:self-auto"
        >
          <FiPlus className="w-4 h-4" />
          <span>Log Clock In/Out</span>
        </button>
      </div>

      {/* Clock In Drawer */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm overflow-hidden"
          >
            <h3 className="text-lg font-bold text-slate-900 mb-4">Add Manual Attendance Log</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
              {/* Select Employee */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Employee *</label>
                <select
                  required
                  value={empId}
                  onChange={(e) => setEmpId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 cursor-pointer"
                >
                  <option value="">Select Employee</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name} ({emp.employee_id})</option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Date *</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              {/* Status */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Status *</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 cursor-pointer"
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Half Day">Half Day</option>
                </select>
              </div>

              {/* Check in */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Clock In time</label>
                <input
                  type="time"
                  disabled={status === "Absent"}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 disabled:opacity-50"
                />
              </div>

              {/* Check out */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Clock Out time</label>
                <input
                  type="time"
                  disabled={status === "Absent"}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 disabled:opacity-50"
                />
              </div>

              {/* Remarks */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Remarks/Note</label>
                <input
                  type="text"
                  placeholder="E.g. Approved leave or on-duty"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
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
                  {submitting ? "Logging..." : "Submit Log"}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logs Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <span className="w-8 h-8 border-4 border-indigo-600/30 border-t-indigo-600 rounded-full animate-spin inline-block" />
            <p className="text-slate-400 text-xs font-semibold mt-2">Connecting logs database...</p>
          </div>
        ) : error ? (
          <div className="p-6 bg-rose-50 border-b border-rose-200 text-rose-800 text-center font-semibold">
            {error}
          </div>
        ) : attendance.length === 0 ? (
          <div className="p-12 text-center text-slate-500 font-medium">
            No attendance register lines found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4 pl-6">Employee</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Clock In</th>
                  <th className="p-4">Clock Out</th>
                  <th className="p-4 pr-6">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {attendance.map((log, idx) => (
                  <tr key={log.id || idx} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 pl-6 font-bold text-slate-800 flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-600">
                        {log.employee?.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span>{log.employee}</span>
                    </td>
                    <td className="p-4 text-slate-500 font-medium">
                      {new Date(log.date).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                      })}
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                        log.status === "Present"
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                          : log.status === "Absent"
                          ? "bg-rose-50 border-rose-200 text-rose-700"
                          : "bg-amber-50 border-amber-200 text-amber-700"
                      }`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600 font-medium">
                      {log.check_in ? (
                        <span className="flex items-center gap-1">
                          <FiClock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{log.check_in.substring(0, 5)}</span>
                        </span>
                      ) : (
                        <span className="text-slate-300">-</span>
                      )}
                    </td>
                    <td className="p-4 text-slate-600 font-medium">
                      {log.check_out ? (
                        <span className="flex items-center gap-1">
                          <FiClock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{log.check_out.substring(0, 5)}</span>
                        </span>
                      ) : (
                        <span className="text-slate-300">-</span>
                      )}
                    </td>
                    <td className="p-4 pr-6 text-slate-400 text-xs italic">
                      {log.remarks || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}