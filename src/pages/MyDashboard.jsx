import { useState, useEffect } from "react";
import api from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiUser, FiBriefcase, FiCalendar, FiClock, FiFileText, 
  FiCheckSquare, FiAlertCircle, FiSend, FiArrowUpRight, FiUnlock 
} from "react-icons/fi";

export default function MyDashboard() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmpId, setSelectedEmpId] = useState(() => {
    return localStorage.getItem("my_dashboard_emp_id") || "";
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Data belonging to selected employee
  const [personalInfo, setPersonalInfo] = useState(null);
  const [myTasks, setMyTasks] = useState([]);
  const [myAttendance, setMyAttendance] = useState([]);
  const [myPayroll, setMyPayroll] = useState([]);

  // Leave Form State (integrated)
  const [leaveType, setLeaveType] = useState("Casual Leave");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  const [submittingLeave, setSubmittingLeave] = useState(false);

  const fetchEmployeesList = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/employees/");
      if (response.data?.status === "success") {
        const list = response.data.data;
        setEmployees(list);
        
        // Default to first employee if none selected
        if (list.length > 0 && !selectedEmpId) {
          setSelectedEmpId(String(list[0].id));
        }
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch employee directories for simulation.");
    } finally {
      setLoading(false);
    }
  };

  const fetchPersonalDashboardData = async (empId) => {
    if (!empId) return;
    try {
      // Fetch details, tasks, attendance, and payroll in parallel
      const [empDetailRes, tasksRes, attendanceRes, payrollRes] = await Promise.all([
        api.get(`/employee/${empId}/`),
        api.get("/tasks/"),
        api.get("/attendance/"),
        api.get("/payroll/")
      ]);

      if (empDetailRes.data) {
        setPersonalInfo(empDetailRes.data.data || empDetailRes.data);
      }

      const idNum = parseInt(empId);

      // Filter tasks for this employee
      if (tasksRes.data?.status === "success") {
        setMyTasks(tasksRes.data.data.filter(t => t.employee_id === idNum));
      }

      // Filter attendance logs for this employee
      if (attendanceRes.data?.status === "success") {
        setMyAttendance(attendanceRes.data.data.filter(a => a.employee_id === idNum));
      }

      // Filter payroll for this employee
      if (payrollRes.data?.status === "success") {
        setMyPayroll(payrollRes.data.data.filter(p => p.employee_id === idNum));
      }
    } catch (err) {
      console.error("Error loading employee specific dashboard metrics", err);
    }
  };

  useEffect(() => {
    fetchEmployeesList();
  }, []);

  useEffect(() => {
    if (selectedEmpId) {
      localStorage.setItem("my_dashboard_emp_id", selectedEmpId);
      fetchPersonalDashboardData(selectedEmpId);
    } else {
      setPersonalInfo(null);
      setMyTasks([]);
      setMyAttendance([]);
      setMyPayroll([]);
    }
  }, [selectedEmpId]);

  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEmpId) return;
    setSubmittingLeave(true);
    try {
      const sDate = new Date(fromDate);
      const eDate = new Date(toDate);
      const diffTime = Math.abs(eDate - sDate);
      const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

      const payload = {
        employee_id: parseInt(selectedEmpId),
        leave_type: leaveType,
        from_date: fromDate,
        to_date: toDate,
        number_of_days: isNaN(days) ? 1 : days,
        reason
      };

      const response = await api.post("/leaves/", payload);
      if (response.status === 201 || response.data?.status === "success") {
        alert("Leave request successfully submitted!");
        setReason("");
        setFromDate("");
        setToDate("");
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to submit leave application");
    } finally {
      setSubmittingLeave(false);
    }
  };

  const handleCompleteTask = async (taskId) => {
    try {
      const endpoint = `/task/${taskId}/complete/`;
      try {
        await api.post(endpoint);
      } catch (err) {
        await api.get(endpoint);
      }
      alert("Task marked as completed!");
      fetchPersonalDashboardData(selectedEmpId);
    } catch (err) {
      console.error(err);
      alert("Failed to complete task");
    }
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#f093fb] relative overflow-hidden -m-4 md:-m-8 p-4 md:p-8">
      {/* Animated background highlights */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto space-y-8 pb-16 relative z-10">
        {/* Simulation Selector bar - Glassmorphism */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl">
          <div>
            <h2 className="text-xl font-bold tracking-tight flex items-center gap-2 text-white">
              <FiUnlock className="text-cyan-300" />
              <span>Employee View Portal</span>
            </h2>
            <p className="text-xs text-white/70 mt-1">Select an employee profile below to simulate their customized workspace dashboard</p>
          </div>
          
          {loading ? (
            <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <select
              value={selectedEmpId}
              onChange={(e) => setSelectedEmpId(e.target.value)}
              className="px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-cyan-300 cursor-pointer min-w-[220px] backdrop-blur-md"
            >
              <option value="" className="text-slate-800">Choose profile...</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id} className="text-slate-800">{emp.name} ({emp.employee_id})</option>
              ))}
            </select>
          )}
        </div>

        {!selectedEmpId ? (
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-12 rounded-3xl text-center text-white/60 font-semibold shadow-2xl">
            Please select an employee profile from the simulator to unlock this dashboard view.
          </div>
        ) : personalInfo ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Column 1: Info and Leave submission */}
            <div className="space-y-8 lg:col-span-1">
              {/* Profile detail card */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl space-y-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white font-extrabold flex items-center justify-center text-lg shadow-lg border border-white/10">
                    {personalInfo.name?.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-lg leading-tight">{personalInfo.name}</h3>
                    <span className="text-xs text-white/60 font-mono mt-1 inline-block">ID: #{personalInfo.employee_id}</span>
                  </div>
                </div>

                <div className="space-y-3.5 border-t border-white/10 pt-6 text-sm text-white/80">
                  <div className="flex items-center gap-2.5">
                    <FiBriefcase className="text-white/60 w-4 h-4 flex-shrink-0" />
                    <span>{personalInfo.designation} &bull; {personalInfo.department}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <FiUser className="text-white/60 w-4 h-4 flex-shrink-0" />
                    <span>Clearance: {personalInfo.role || "Employee"}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-white/50 font-bold w-12 block">Email:</span>
                    <span className="truncate">{personalInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-white/50 font-bold w-12 block">Phone:</span>
                    <span>{personalInfo.phone || "N/A"}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-white/50 font-bold w-12 block">Joined:</span>
                    <span>{personalInfo.joining_date}</span>
                  </div>
                </div>
              </motion.div>

              {/* Leave Apply form */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-3xl shadow-2xl space-y-4"
              >
                <h3 className="font-bold text-white text-base">File Leave Application</h3>
                <form onSubmit={handleLeaveSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60 block uppercase tracking-wider pl-1">Leave Type</label>
                    <select
                      value={leaveType}
                      onChange={(e) => setLeaveType(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/20 backdrop-blur-md"
                    >
                      <option value="Casual Leave" className="text-slate-800">Casual Leave</option>
                      <option value="Sick Leave" className="text-slate-800">Sick Leave</option>
                      <option value="Paid Leave" className="text-slate-800">Paid Leave</option>
                      <option value="On Duty" className="text-slate-800">On Duty</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60 block uppercase tracking-wider pl-1">Start Date</label>
                      <input
                        type="date"
                        required
                        value={fromDate}
                        onChange={(e) => setFromDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/60 block uppercase tracking-wider pl-1">End Date</label>
                      <input
                        type="date"
                        required
                        value={toDate}
                        onChange={(e) => setToDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/60 block uppercase tracking-wider pl-1">Reason Details</label>
                    <input
                      type="text"
                      required
                      placeholder="Brief description"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-white placeholder-white/30"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingLeave}
                    className="w-full flex items-center justify-center gap-2 bg-white text-purple-600 hover:bg-white/90 font-semibold py-3 px-4 rounded-xl transition disabled:opacity-50 text-sm shadow-lg cursor-pointer"
                  >
                    <FiSend className="w-4 h-4" />
                    <span>{submittingLeave ? "Filing request..." : "Submit Leave Application"}</span>
                  </button>
                </form>
              </motion.div>
            </div>

            {/* Column 2: Personal Tasks and Pay slips */}
            <div className="space-y-8 lg:col-span-2">
              
              {/* My Tasks lists */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 md:p-8 rounded-3xl shadow-2xl space-y-6"
              >
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                    <FiCheckSquare className="text-white w-5 h-5" />
                    <span>My Assigned Tasks</span>
                  </h3>
                  <span className="text-xs font-bold bg-white/25 border border-white/20 text-white px-3 py-1 rounded-full">
                    {myTasks.length} Active
                  </span>
                </div>

                {myTasks.length === 0 ? (
                  <div className="py-8 text-center text-white/50 text-xs font-semibold">
                    You have no pending tasks. Enjoy your day!
                  </div>
                ) : (
                  <div className="divide-y divide-white/10">
                    {myTasks.map((task) => (
                      <div key={task.id} className="py-4 first:pt-0 last:pb-0 flex flex-wrap justify-between items-center gap-4">
                        <div>
                          <h4 className="font-bold text-white text-sm">{task.title}</h4>
                          <p className="text-xs text-white/70 mt-1 max-w-md">{task.description}</p>
                          <div className="flex gap-4 text-[10px] font-bold text-white/50 mt-2 uppercase tracking-wider">
                            <span>Priority: {task.priority}</span>
                            <span>Deadline: {task.deadline}</span>
                            {task.bonus_amount > 0 && (
                              <span className="text-emerald-400 font-bold">Reward Bonus: {formatCurrency(task.bonus_amount)}</span>
                            )}
                          </div>
                        </div>

                        {task.status !== "Completed" ? (
                          <button
                            onClick={() => handleCompleteTask(task.id)}
                            className="px-3.5 py-1.5 bg-white text-purple-600 hover:bg-white/90 font-bold border border-white/20 rounded-xl text-xs transition cursor-pointer"
                          >
                            Mark Done
                          </button>
                        ) : (
                          <span className="px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold rounded-lg text-xs">
                            Completed
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* My Pay slip list */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 md:p-8 rounded-3xl shadow-2xl space-y-6"
              >
                <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                  <FiFileText className="text-white w-5 h-5" />
                  <span>My Pay Slips</span>
                </h3>

                {myPayroll.length === 0 ? (
                  <div className="py-8 text-center text-white/50 text-xs font-semibold">
                    No pay logs uploaded for this profile.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {myPayroll.map((pay) => (
                      <div 
                        key={pay.id} 
                        className="p-4 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center"
                      >
                        <div>
                          <h4 className="font-bold text-white text-sm">{pay.month}</h4>
                          <p className="text-[10px] text-white/50 font-semibold mt-1">Payout status: {pay.status}</p>
                          <p className="text-base font-extrabold text-white mt-2">{formatCurrency(pay.net_salary)}</p>
                        </div>

                        <div className="text-xs font-mono font-bold text-white/40">
                          TRN-00{pay.id}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* My Attendance summary logs */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 md:p-8 rounded-3xl shadow-2xl space-y-6"
              >
                <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                  <FiClock className="text-white w-5 h-5" />
                  <span>My Clock Logs</span>
                </h3>

                {myAttendance.length === 0 ? (
                  <div className="py-8 text-center text-white/50 text-xs font-semibold">
                    No clock logs registered.
                  </div>
                ) : (
                  <div className="divide-y divide-white/10 max-h-60 overflow-y-auto scrollbar-thin">
                    {myAttendance.map((log) => (
                      <div key={log.id} className="py-3 flex justify-between items-center text-sm text-white/90">
                        <div className="font-semibold">
                          {new Date(log.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                        </div>
                        <div className="flex gap-4 items-center">
                          <span className="text-xs text-white/60">
                            {log.check_in?.substring(0, 5)} - {log.check_out?.substring(0, 5) || "Active"}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                            log.status === "Present"
                              ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-300"
                              : "bg-rose-500/20 border-rose-500/30 text-rose-300"
                          }`}>
                            {log.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        ) : (
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-12 rounded-3xl text-center text-white/60 font-semibold shadow-2xl">
            Failed to load employee details.
          </div>
        )}
      </div>
    </div>
  );
}
