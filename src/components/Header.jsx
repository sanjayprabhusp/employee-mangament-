import { FiMenu, FiShield, FiUser, FiBell } from "react-icons/fi";
import { useLocation } from "react-router-dom";

export default function Header({ setIsOpen, userRole, setUserRole }) {
  const location = useLocation();

  // Get dynamic title based on path
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === "/" || path === "/dashboard") return "Thiran360AI";
    if (path.startsWith("/employees")) return "Employee Directory";
    if (path.startsWith("/add-employee")) return "Add Employee";
    if (path.startsWith("/edit-employee")) return "Modify Employee Details";
    if (path.startsWith("/departments")) return "Departments & Teams";
    if (path.startsWith("/roles")) return "Access Roles & Designations";
    if (path.startsWith("/attendance")) return "Time & Attendance Log";
    if (path.startsWith("/leaves")) return "Leave & Time Off Requests";
    if (path.startsWith("/payroll")) return "Payroll & Compensation";
    if (path.startsWith("/tasks")) return "Operations Task board";
    if (path.startsWith("/my-dashboard")) return "My Personal Dashboard";
    if (path.startsWith("/login")) return "Security Login";
    if (path.startsWith("/register")) return "Create Workspace Account";
    return "Control Center";
  };

  const handleRoleToggle = () => {
    const nextRole = userRole === "admin" ? "employee" : "admin";
    setUserRole(nextRole);
  };

  return (
    <header className="h-20 backdrop-blur-xl bg-white/5 border-b border-white/10 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left section: Hamburger & Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-xl text-white/60 hover:bg-white/10 active:bg-white/15 lg:hidden transition-colors"
          aria-label="Toggle Navigation Sidebar"
        >
          <FiMenu className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight transition-all duration-300">
            {getPageTitle()}
          </h1>
          <p className="text-xs text-white/40 hidden sm:block mt-0.5">
            Thiran360AI Automation Hub
          </p>
        </div>
      </div>

      {/* Right section: System Status & User Actions */}
      <div className="flex items-center gap-4">
        {/* Connection status (pill badge) */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>Backend Connected</span>
        </div>

        {/* Role Toggle Switcher */}
        <button
          onClick={handleRoleToggle}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-200 backdrop-blur-sm ${userRole === "admin"
              ? "bg-indigo-500/15 border-indigo-400/30 text-indigo-300 hover:bg-indigo-500/25"
              : "bg-cyan-500/15 border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/25"
            }`}
          title="Switch workspace view to test other screens"
        >
          {userRole === "admin" ? (
            <>
              <FiShield className="w-3.5 h-3.5" />
              <span>Admin Mode</span>
            </>
          ) : (
            <>
              <FiUser className="w-3.5 h-3.5" />
              <span>Employee Mode</span>
            </>
          )}
        </button>

        {/* Notification bell */}
        <button className="p-2.5 rounded-xl text-white/50 hover:bg-white/10 hover:text-white relative border border-white/10 backdrop-blur-sm">
          <FiBell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-400 ring-2 ring-[#1e1b4b]" />
        </button>
      </div>
    </header>
  );
}
