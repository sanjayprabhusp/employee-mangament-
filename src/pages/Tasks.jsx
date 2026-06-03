import { useState, useEffect } from "react";
import api from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiPlus, FiCheckSquare, FiClock, FiAlertCircle, FiUser, 
  FiTrendingUp, FiCheck, FiAward, FiSettings, FiTrash2 
} from "react-icons/fi";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [userRole, setUserRole] = useState(() => localStorage.getItem("user_role") || "admin");
  const [selectedTaskForBonus, setSelectedTaskForBonus] = useState(null);

  // Bonus Edit Form State
  const [bonusInput, setBonusInput] = useState("0");
  const [deductionInput, setDeductionInput] = useState("0");
  const [updatingBonus, setUpdatingBonus] = useState(false);

  // Task Form State
  const [empId, setEmpId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [bonusAmount, setBonusAmount] = useState("0");
  const [submitting, setSubmitting] = useState(false);

  // Sync user role
  useEffect(() => {
    const handleStorageChange = () => {
      setUserRole(localStorage.getItem("user_role") || "admin");
    };
    const interval = setInterval(handleStorageChange, 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");
      
      const [tasksRes, empRes] = await Promise.all([
        api.get("/tasks/"),
        api.get("/employees/")
      ]);

      if (tasksRes.data?.status === "success") {
        setTasks(tasksRes.data.data);
      }
      if (empRes.data?.status === "success") {
        setEmployees(empRes.data.data);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch task registers from server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!empId) {
      alert("Please select an employee");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        employee_id: parseInt(empId),
        title,
        description,
        deadline,
        priority,
        status: "Pending",
        assigned_date: new Date().toISOString().split("T")[0],
        bonus_amount: parseFloat(bonusAmount || 0)
      };

      const response = await api.post("/tasks/", payload);
      if (response.status === 201 || response.data?.status === "success") {
        alert("Task successfully generated and assigned!");
        setTitle("");
        setDescription("");
        setDeadline("");
        setBonusAmount("0");
        setShowAddForm(false);
        fetchTasks();
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to create task");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompleteTask = async (id) => {
    try {
      const endpoint = `/task/${id}/complete/`;
      try {
        await api.post(endpoint);
      } catch (err) {
        if (err.response?.status === 405 || err.message?.includes("405")) {
          await api.get(endpoint);
        } else {
          throw err;
        }
      }
      alert("Task marked as completed!");
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to complete task");
    }
  };

  const handleUpdateBonusDeduction = async (e) => {
    e.preventDefault();
    if (!selectedTaskForBonus) return;
    setUpdatingBonus(true);
    try {
      const endpoint = `/task/${selectedTaskForBonus.id}/bonus-deduction/`;
      const payload = {
        bonus_amount: parseFloat(bonusInput || 0),
        deduction_amount: parseFloat(deductionInput || 0)
      };

      // Try PUT/POST
      try {
        await api.put(endpoint, payload);
      } catch (err) {
        await api.post(endpoint, payload);
      }
      alert("Task financial details successfully adjusted!");
      setSelectedTaskForBonus(null);
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to adjust bonuses/deductions.");
    } finally {
      setUpdatingBonus(false);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await api.delete(`/task/${id}/`);
      alert("Task deleted!");
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to delete task");
    }
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  // Group tasks
  const pendingTasksList = tasks.filter(t => t.status !== "Completed");
  const completedTasksList = tasks.filter(t => t.status === "Completed");

  return (
    <div className="space-y-8 pb-16">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Task Boards</h2>
          <p className="text-xs text-slate-500 mt-1">Review operational tasks, project deadlines, and compensation incentives</p>
        </div>
        {userRole === "admin" && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition shadow-lg shadow-indigo-600/10 self-start sm:self-auto"
          >
            <FiPlus className="w-4 h-4" />
            <span>Create Task</span>
          </button>
        )}
      </div>

      {/* Add Task Drawer */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm overflow-hidden"
          >
            <h3 className="text-lg font-bold text-slate-900 mb-4">Create & Assign Workspace Task</h3>
            <form onSubmit={handleCreateTask} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Select Employee */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Assignee *</label>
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

              {/* Task Title */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Task Title *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Develop login system"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              {/* Description */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Description</label>
                <textarea
                  placeholder="Task specifications..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="2"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              {/* Deadline */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Deadline Date *</label>
                <input
                  type="date"
                  required
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              {/* Priority */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Task Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 cursor-pointer"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              {/* Bonus Amount */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider block">Incentive Bonus (₹)</label>
                <input
                  type="number"
                  placeholder="E.g. 5000"
                  value={bonusAmount}
                  onChange={(e) => setBonusAmount(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              <div className="md:col-span-2 flex justify-end gap-3 mt-4 border-t pt-4">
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
                  {submitting ? "Saving..." : "Assign Task"}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Columns Board Grid */}
      {loading ? (
        <div className="p-8 text-center bg-white rounded-3xl border border-slate-200/80 shadow-sm">
          <span className="w-8 h-8 border-4 border-indigo-600/30 border-t-indigo-600 rounded-full animate-spin inline-block" />
          <p className="text-slate-400 text-xs font-semibold mt-2">Loading tasks register...</p>
        </div>
      ) : error ? (
        <div className="p-6 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl text-center font-semibold">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1: Pending Tasks */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                <span>Pending / In Progress</span>
              </h3>
              <span className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded-full">
                {pendingTasksList.length}
              </span>
            </div>

            {pendingTasksList.length === 0 ? (
              <div className="p-8 bg-slate-50 border border-dashed rounded-2xl text-center text-slate-400 text-sm font-medium">
                No pending tasks found.
              </div>
            ) : (
              <div className="space-y-4">
                {pendingTasksList.map((task, idx) => (
                  <motion.div
                    key={task.id || idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 space-y-4"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-slate-800 text-base">{task.title}</h4>
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md border inline-block mt-1 ${
                          task.priority === "High"
                            ? "bg-rose-50 border-rose-200 text-rose-700"
                            : task.priority === "Medium"
                            ? "bg-amber-50 border-amber-200 text-amber-700"
                            : "bg-slate-50 border-slate-200 text-slate-500"
                        }`}>
                          {task.priority} Priority
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {userRole === "admin" && (
                          <button
                            onClick={() => {
                              setSelectedTaskForBonus(task);
                              setBonusInput(String(task.bonus_amount || 0));
                              setDeductionInput(String(task.deduction_amount || 0));
                            }}
                            className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition"
                            title="Adjust bonus settings"
                          >
                            <FiSettings className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition"
                          title="Delete task record"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-slate-500 text-xs leading-relaxed">{task.description}</p>

                    <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-1 text-slate-400 font-semibold">
                        <FiUser className="w-3.5 h-3.5" />
                        <span>{task.employee}</span>
                      </span>

                      <span className="flex items-center gap-1 text-slate-500 font-semibold bg-slate-50 border px-2 py-0.5 rounded-md">
                        <FiClock className="w-3.5 h-3.5" />
                        <span>Due: {new Date(task.deadline).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</span>
                      </span>
                    </div>

                    {/* Complete button */}
                    <button
                      onClick={() => handleCompleteTask(task.id)}
                      className="w-full flex items-center justify-center gap-1.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl border border-indigo-200 transition"
                    >
                      <FiCheck className="w-4 h-4" />
                      <span>Complete Task</span>
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Completed Tasks */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>Finished Targets</span>
              </h3>
              <span className="text-xs bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full">
                {completedTasksList.length}
              </span>
            </div>

            {completedTasksList.length === 0 ? (
              <div className="p-8 bg-slate-50 border border-dashed rounded-2xl text-center text-slate-400 text-sm font-medium">
                No completed tasks found.
              </div>
            ) : (
              <div className="space-y-4">
                {completedTasksList.map((task, idx) => (
                  <motion.div
                    key={task.id || idx}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm opacity-90 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-3 bg-emerald-500/10 text-emerald-600 rounded-bl-2xl">
                      <FiCheck className="w-4 h-4" />
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-slate-800 text-base">{task.title}</h4>
                        <span className="text-[10px] font-bold text-slate-400 block mt-1">Completed Date: {task.completed_date || "Processed"}</span>
                      </div>

                      <p className="text-slate-500 text-xs leading-relaxed">{task.description}</p>

                      <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <span className="flex items-center gap-1 text-slate-400 font-semibold">
                          <FiUser className="w-3.5 h-3.5" />
                          <span>{task.employee}</span>
                        </span>

                        <div className="flex gap-2">
                          {task.bonus_amount > 0 && (
                            <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md font-bold">
                              <FiAward className="w-3.5 h-3.5" />
                              <span>Bonus: {formatCurrency(task.bonus_amount)}</span>
                            </span>
                          )}
                          {task.deduction_amount > 0 && (
                            <span className="flex items-center gap-1 text-rose-700 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-md font-bold">
                              <span>Penalty: -{formatCurrency(task.deduction_amount)}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bonus Adjustment Dialog Overlay */}
      <AnimatePresence>
        {selectedTaskForBonus && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-md p-6 overflow-hidden"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-2">Adjust Task Compensations</h3>
              <p className="text-xs text-slate-500 mb-6">Modify financial incentives for: "{selectedTaskForBonus.title}"</p>

              <form onSubmit={handleUpdateBonusDeduction} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600 block uppercase">Earned Bonus (₹)</label>
                  <input
                    type="number"
                    required
                    value={bonusInput}
                    onChange={(e) => setBonusInput(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600 block uppercase">Deduction Penalty (₹)</label>
                  <input
                    type="number"
                    required
                    value={deductionInput}
                    onChange={(e) => setDeductionInput(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t mt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedTaskForBonus(null)}
                    className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl text-xs font-bold transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updatingBonus}
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition disabled:opacity-50"
                  >
                    {updatingBonus ? "Saving..." : "Apply Financials"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}