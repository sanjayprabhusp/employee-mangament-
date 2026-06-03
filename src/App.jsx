import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

function App() {
  const location = useLocation();

  // Read initial userRole from localStorage or default to "admin"
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem("user_role") || "admin";
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Sync role with localStorage
  useEffect(() => {
    localStorage.setItem("user_role", userRole);
  }, [userRole]);

  const isAuthPage = ["/login", "/register"].includes(location.pathname);

  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#311042] text-slate-100 font-sans relative overflow-hidden flex items-center justify-center">
        {/* Decorative dynamic glows for Login/Register */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        <div className="w-full max-w-md relative z-10">
          <AppRoutes />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-slate-100 font-sans relative">
      {/* Ambient glow orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-indigo-500/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      {/* Sidebar Navigation */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        userRole={userRole} 
        setUserRole={setUserRole} 
      />

      {/* Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen relative z-10">
        {/* Global Header */}
        <Header 
          setIsOpen={setIsSidebarOpen} 
          userRole={userRole} 
          setUserRole={setUserRole} 
        />

        {/* Main Workspace */}
        <main className="flex-grow p-4 md:p-8 max-w-[1600px] w-full mx-auto animate-fade-in">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
}

export default App;