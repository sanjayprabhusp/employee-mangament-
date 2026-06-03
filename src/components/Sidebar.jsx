import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FiGrid, FiUsers, FiBriefcase, FiShield, 
  FiCalendar, FiFileText, FiDollarSign, 
  FiCheckSquare, FiUser, FiLogOut, FiMenu, FiX
} from "react-icons/fi";

export default function Sidebar({ isOpen, setIsOpen, userRole, setUserRole }) {
  const location = useLocation();

  const adminLinks = [
    { name: "Dashboard", path: "/dashboard", icon: <FiGrid className="w-5 h-5" /> },
    { name: "Employees", path: "/employees", icon: <FiUsers className="w-5 h-5" /> },
    { name: "Departments", path: "/departments", icon: <FiBriefcase className="w-5 h-5" /> },
    { name: "Roles", path: "/roles", icon: <FiShield className="w-5 h-5" /> },
    { name: "Attendance", path: "/attendance", icon: <FiCalendar className="w-5 h-5" /> },
    { name: "Leaves Approval", path: "/leaves", icon: <FiFileText className="w-5 h-5" /> },
    { name: "Payroll", path: "/payroll", icon: <FiDollarSign className="w-5 h-5" /> },
    { name: "Tasks Management", path: "/tasks", icon: <FiCheckSquare className="w-5 h-5" /> },
  ];

  const employeeLinks = [
    { name: "My Dashboard", path: "/my-dashboard", icon: <FiUser className="w-5 h-5" /> },
    { name: "Attendance logs", path: "/attendance", icon: <FiCalendar className="w-5 h-5" /> },
    { name: "Leaves Request", path: "/leaves", icon: <FiFileText className="w-5 h-5" /> },
    { name: "Payroll & Slip", path: "/payroll", icon: <FiDollarSign className="w-5 h-5" /> },
    { name: "My Tasks", path: "/tasks", icon: <FiCheckSquare className="w-5 h-5" /> },
  ];

  const links = userRole === "admin" ? adminLinks : employeeLinks;

  const sidebarVariants = {
    open: { x: 0, opacity: 1, width: 260 },
    closed: { x: "-100%", opacity: 0, width: 0 }
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-slate-900 text-slate-100 border-r border-slate-800 transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:w-64 w-64 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Sidebar Header Logo */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-slate-800 bg-slate-950/20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="text-white font-extrabold text-lg">T</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base leading-none text-white tracking-wide">Thiran360AI</span>
              <span className="text-xs text-slate-400 mt-0.5">Control Center</span>
            </div>
          </Link>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-800 lg:hidden text-slate-400 hover:text-white"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        {/* User Badge Info */}
        <div className="p-4 mx-4 mt-6 rounded-2xl bg-slate-800/40 border border-slate-800/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center font-bold text-indigo-300">
            {userRole === "admin" ? "AD" : "EM"}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs text-slate-400">Signed in as</span>
            <span className="text-sm font-semibold text-white truncate capitalize">
              {userRole === "admin" ? "Administrator" : "Employee user"}
            </span>
          </div>
        </div>

        {/* Sidebar Menu Items */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
          <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">
            Navigation
          </span>
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => {
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive 
                    ? "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-600/10"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                }`}
              >
                <span className={`transition-colors duration-200 ${isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-400"}`}>
                  {link.icon}
                </span>
                <span>{link.name}</span>
                {isActive && (
                  <motion.span 
                    layoutId="activeIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/20 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs text-slate-500 px-2">
            <span>Server: Connected</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <Link
            to="/login"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
          >
            <FiLogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
