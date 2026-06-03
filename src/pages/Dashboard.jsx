import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { motion } from "framer-motion";
import {
  FiUsers, FiCheckCircle, FiDollarSign, FiAward,
  FiArrowUpRight, FiLayers, FiAlertCircle, FiSettings,
  FiBell, FiUser, FiMenu, FiSearch, FiGrid, FiLogOut
} from "react-icons/fi";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [topPerformers, setTopPerformers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsRes, performersRes] = await Promise.all([
        api.get("/dashboard/monthly/"),
        api.get("/top-performers/"),
      ]);

      if (statsRes.data?.status === "success") {
        setStats(statsRes.data.data);
      }
      if (performersRes.data?.status === "success") {
        setTopPerformers(performersRes.data.data);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch dashboard intelligence from the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Format currencies
  const formatCurrency = (val) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  // Safe metrics fallback
  const totalEmployees = stats?.employees?.total ?? 0;
  const presentEmployees = stats?.employees?.present_this_month ?? 0;
  const absentEmployees = stats?.employees?.absent_this_month ?? 0;

  const totalTasks = stats?.tasks?.total ?? 0;
  const completedTasks = stats?.tasks?.completed ?? 0;
  const pendingTasks = stats?.tasks?.pending ?? 0;
  const taskCompletionRate = parseFloat(stats?.tasks?.completion_rate || 0);

  const totalPayroll = stats?.payroll?.total_payroll_generated ?? 0;
  const totalBonus = stats?.payroll?.total_bonus_distributed ?? 0;
  const totalDeductions = stats?.payroll?.total_deductions_applied ?? 0;

  // Chart data sets
  const taskData = [
    { name: "Completed", value: completedTasks, color: "#10b981" },
    { name: "Pending", value: pendingTasks, color: "#6366f1" }
  ].filter(t => t.value > 0);

  // If both are 0, put a dummy pending task for chart representation
  if (taskData.length === 0) {
    taskData.push({ name: "No Active Tasks", value: 1, color: "#cbd5e1" });
  }

  const attendanceData = [
    { name: "Present", value: presentEmployees, color: "#10b981" },
    { name: "Absent/Leave", value: absentEmployees, color: "#f43f5e" }
  ].filter(a => a.value > 0);

  if (attendanceData.length === 0) {
    attendanceData.push({ name: "No Attendance Marked", value: 1, color: "#cbd5e1" });
  }

  const financialData = [
    { name: "Basic Salary", amount: totalPayroll },
    { name: "Bonuses", amount: totalBonus },
    { name: "Deductions", amount: totalDeductions }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#f093fb] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Glassmorphism Header Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden text-white/80 hover:text-white transition p-2 rounded-lg bg-white/10"
              >
                <FiMenu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm flex items-center justify-center border border-white/20">
                  <FiGrid className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white tracking-tight">Thiran360AI</h1>
                  <p className="text-[10px] text-white/60 font-mono">CORPORATE HUB</p>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex items-center bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 px-4 py-2 w-96">
              <FiSearch className="text-white/50 w-4 h-4" />
              <input
                type="text"
                placeholder="Search dashboard..."
                className="bg-transparent border-none outline-none text-white placeholder-white/40 text-sm w-full px-3"
              />
            </div>

            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition">
                <FiBell className="w-5 h-5 text-white/80" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                  <FiUser className="w-4 h-4 text-white" />
                </div>
                <span className="hidden md:inline text-white/90 text-sm font-medium">Alex Ryan</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1a] border-r border-white/10 p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                <FiGrid className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white tracking-tight">Thiran360AI</h1>
                <p className="text-[11px] text-purple-400 font-mono">CORPORATE HUB</p>
              </div>
            </div>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-purple-600/20 text-purple-400 text-sm font-medium">
                <FiGrid className="w-4 h-4" />
                Dashboard
              </button>
              <Link to="/employees" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 transition text-sm font-medium">
                <FiUsers className="w-4 h-4" />
                Employees
              </Link>
              <Link to="/tasks" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 transition text-sm font-medium">
                <FiLayers className="w-4 h-4" />
                Tasks
              </Link>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 transition text-sm font-medium">
                <FiLogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8 pb-16">
          {/* Welcome Banner - Glassmorphism */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="relative p-8 md:p-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white/90 text-xs font-semibold uppercase tracking-wider border border-white/20">
                Thiran360AI Corporate Hub
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-4 mb-4 text-white">
                Welcome to the Thiran360AI
              </h1>
              <p className="text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
                Manage your global team, tasks, payroll logs, and leave requests. Empowering modern workspaces through software and AI tools.
              </p>
              <div className="flex flex-wrap gap-4 mt-6">
                <Link
                  to="/employees"
                  className="px-6 py-2.5 rounded-xl bg-white text-purple-600 hover:bg-white/90 font-semibold text-sm transition shadow-lg"
                >
                  Manage Employees
                </Link>
                <Link
                  to="/tasks"
                  className="px-6 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20 font-semibold text-sm transition"
                >
                  View Task Logs
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Error alert */}
          {error && (
            <div className="p-4 bg-amber-500/20 backdrop-blur-sm border border-amber-500/30 text-amber-100 rounded-2xl flex items-center gap-3">
              <FiAlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-semibold">{error}</span>
              <button
                onClick={fetchData}
                className="ml-auto text-xs bg-amber-500/30 hover:bg-amber-500/40 px-3 py-1.5 rounded-lg transition font-bold"
              >
                Retry Connection
              </button>
            </div>
          )}

          {/* KPI Stats grid - Glassmorphism Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* KPI 1 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-purple-500/30 flex items-center justify-center">
                  <FiUsers className="w-6 h-6 text-white" />
                </div>
                <FiArrowUpRight className="text-emerald-400 w-4 h-4 opacity-70" />
              </div>
              <p className="text-white/60 text-sm font-medium uppercase tracking-wide">Total Employees</p>
              <p className="text-3xl font-bold text-white mt-1">
                {loading ? <span className="inline-block w-12 h-8 bg-white/20 animate-pulse rounded" /> : totalEmployees}
              </p>
            </motion.div>

            {/* KPI 2 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/30 flex items-center justify-center mb-3">
                <FiCheckCircle className="w-6 h-6 text-white" />
              </div>
              <p className="text-white/60 text-sm font-medium uppercase tracking-wide">Task Completion</p>
              <p className="text-3xl font-bold text-white mt-1">
                {loading ? <span className="inline-block w-12 h-8 bg-white/20 animate-pulse rounded" /> : `${taskCompletionRate.toFixed(0)}%`}
              </p>
              <div className="mt-2 h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${taskCompletionRate}%` }}></div>
              </div>
            </motion.div>

            {/* KPI 3 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/30 flex items-center justify-center mb-3">
                <FiLayers className="w-6 h-6 text-white" />
              </div>
              <p className="text-white/60 text-sm font-medium uppercase tracking-wide">Active Tasks</p>
              <p className="text-3xl font-bold text-white mt-1">
                {loading ? <span className="inline-block w-12 h-8 bg-white/20 animate-pulse rounded" /> : pendingTasks}
              </p>
            </motion.div>

            {/* KPI 4 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/30 flex items-center justify-center mb-3">
                <FiDollarSign className="w-6 h-6 text-white" />
              </div>
              <p className="text-white/60 text-sm font-medium uppercase tracking-wide">Payroll Budget</p>
              <p className="text-2xl font-bold text-white mt-1 truncate">
                {loading ? <span className="inline-block w-20 h-8 bg-white/20 animate-pulse rounded" /> : formatCurrency(totalPayroll)}
              </p>
            </motion.div>
          </div>

          {/* Visual Analytics & Data Charts - Glassmorphism */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Financial Bar Chart */}
            <div className="lg:col-span-2 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Financial Breakdown</h2>
                  <span className="text-sm text-white/50">Overview of basic wages, bonuses, and deductions</span>
                </div>
                <span className="text-xs font-semibold text-white/70 bg-white/10 px-3 py-1.5 rounded-lg">
                  {stats?.month || "Current Month"}
                </span>
              </div>

              <div className="h-80">
                {loading ? (
                  <div className="w-full h-full bg-white/5 animate-pulse rounded-2xl flex items-center justify-center text-white/40 text-sm font-semibold">
                    Building Visualizations...
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={financialData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                      <XAxis dataKey="name" stroke="#ffffff80" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="#ffffff80" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val / 1000}k`} />
                      <Tooltip
                        formatter={(value) => [formatCurrency(value), "Amount"]}
                        contentStyle={{ background: "rgba(0, 204, 255, 0.8)", borderRadius: "12px", border: "none", color: "#fff", backdropFilter: "blur(10px)" }}
                      />
                      <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                        <Cell fill="#a855f7" />
                        <Cell fill="#10b981" />
                        <Cell fill="#f43f5e" />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Task Pie Chart */}
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8">
              <div>
                <h2 className="text-xl font-bold text-white">Task Allocation</h2>
                <span className="text-sm text-white/50">Proportion of finished work targets</span>
              </div>

              <div className="h-64 relative flex items-center justify-center">
                {loading ? (
                  <div className="w-36 h-36 bg-white/10 rounded-full animate-pulse" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={taskData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={85}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {taskData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(255,255,255,0.2)" strokeWidth={2} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: "rgba(0,0,0,0.8)", borderRadius: "12px", border: "none", color: "#fff", backdropFilter: "blur(10px)" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-white">
                    {loading ? "..." : `${taskCompletionRate.toFixed(0)}%`}
                  </span>
                  <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">Rate</span>
                </div>
              </div>

              <div className="flex justify-center gap-6 mt-4 text-sm font-semibold">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-white/80">Completed ({completedTasks})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-indigo-500" />
                  <span className="text-white/80">Pending ({pendingTasks})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Top Performers Section - Glassmorphism */}
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FiAward className="text-amber-400 w-5 h-5" />
                  <span>Top Performers of the Month</span>
                </h2>
                <span className="text-sm text-white/50">Employees with highest task completion rates and bonus earnings</span>
              </div>
              <Link to="/employees" className="text-sm font-semibold text-purple-300 hover:text-purple-200 flex items-center gap-1 transition">
                <span>View All Employees</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-4">
                <div className="h-20 bg-white/5 rounded-2xl animate-pulse" />
                <div className="h-20 bg-white/5 rounded-2xl animate-pulse" />
              </div>
            ) : topPerformers.length === 0 ? (
              <div className="py-8 text-center text-white/50 text-sm font-medium">
                No top performance data recorded for this cycle yet.
              </div>
            ) : (
              <div className="grid gap-4">
                {topPerformers.map((perf, index) => (
                  <div
                    key={perf.employee_id || index}
                    className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition duration-200"
                  >
                    {/* Employee details */}
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center font-bold shadow-lg">
                          {perf.name?.split(" ").map(n => n[0]).join("")}
                        </div>
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-[10px] text-black font-extrabold rounded-full border-2 border-white/20 flex items-center justify-center">
                          {index + 1}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base">{perf.name}</h3>
                        <p className="text-xs text-white/50 font-semibold">{perf.designation} &bull; {perf.department}</p>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="flex-1 max-w-xs min-w-[150px] space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-white/60">
                        <span>Task Completion</span>
                        <span>{parseFloat(perf.completion_rate).toFixed(0)}%</span>
                      </div>
                      <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                          style={{ width: `${perf.completion_rate}%` }}
                        />
                      </div>
                    </div>

                    {/* Status counts & bonuses */}
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-right">
                        <span className="text-xs text-white/50 font-semibold block uppercase">Tasks done</span>
                        <span className="font-bold text-white">{perf.completed_tasks} / {perf.total_tasks}</span>
                      </div>
                      <div className="text-right border-l pl-6 border-white/20">
                        <span className="text-xs text-white/50 font-semibold block uppercase">Bonus Earned</span>
                        <span className="font-extrabold text-emerald-400">{formatCurrency(perf.total_bonus_earned)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}