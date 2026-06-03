import { useState, useEffect } from "react";
import api from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiShield, FiCalendar, FiUsers, FiAlertCircle } from "react-icons/fi";

export default function Roles() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // Form State
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchRoles = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/roles/");
      if (response.data?.status === "success") {
        setRoles(response.data.data);
      } else {
        setRoles([]);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch authorization roles from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await api.post("/roles/", {
        role_name: roleName,
        description
      });
      if (response.status === 201 || response.data?.status === "success") {
        alert("Authorization role successfully added!");
        setRoleName("");
        setDescription("");
        setShowAddForm(false);
        fetchRoles();
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to create role. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const iconColors = [
    "from-indigo-500/30 to-purple-500/30 border-indigo-400/30 text-indigo-300",
    "from-cyan-500/30 to-blue-500/30 border-cyan-400/30 text-cyan-300",
    "from-emerald-500/30 to-teal-500/30 border-emerald-400/30 text-emerald-300",
    "from-rose-500/30 to-pink-500/30 border-rose-400/30 text-rose-300",
    "from-amber-500/30 to-orange-500/30 border-amber-400/30 text-amber-300",
  ];

  const inputClass = "w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400/30 text-white placeholder-white/30";

  return (
    <div className="space-y-8 pb-16">
      {/* Header Panel */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 backdrop-blur-xl bg-white/10 p-6 rounded-2xl border border-white/15 shadow-lg"
      >
        <div>
          <h2 className="text-xl font-bold text-white">Workspace Authorization Roles</h2>
          <p className="text-xs text-white/50 mt-1">Configure employee permissions, clearance, and security groups</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition shadow-lg shadow-indigo-500/25 self-start sm:self-auto"
        >
          <FiPlus className="w-4 h-4" />
          <span>New Role</span>
        </button>
      </motion.div>

      {/* Add Role Drawer */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="backdrop-blur-xl bg-white/[0.07] border border-white/10 rounded-2xl p-6 shadow-lg overflow-hidden"
          >
            <h3 className="text-lg font-bold text-white mb-4">Add Access Designation Role</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider block">Role Code name *</label>
                <input type="text" required placeholder="E.g. Engineer, Manager, Lead" value={roleName} onChange={(e) => setRoleName(e.target.value)} className={inputClass} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider block">Description</label>
                <input type="text" placeholder="Optional details regarding clearance limits" value={description} onChange={(e) => setDescription(e.target.value)} className={inputClass} />
              </div>

              <div className="md:col-span-2 flex justify-end gap-3 mt-4 border-t border-white/10 pt-4">
                <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2.5 border border-white/15 text-white/70 rounded-xl font-semibold text-sm transition hover:bg-white/5">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl font-semibold text-sm transition disabled:opacity-50 shadow-lg shadow-indigo-500/25">
                  {submitting ? "Saving..." : "Create Role"}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid listing */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => (
            <div key={n} className="h-48 backdrop-blur-xl bg-white/5 animate-pulse rounded-2xl border border-white/10" />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-2xl text-center font-semibold backdrop-blur-xl">
          {error}
        </div>
      ) : roles.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 p-12 rounded-2xl border border-white/10 text-center text-white/40 font-medium">
          No authorization roles registered.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role, idx) => (
            <motion.div
              key={role.id || idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="backdrop-blur-xl bg-white/[0.07] p-6 rounded-2xl border border-white/10 flex flex-col justify-between hover:bg-white/[0.12] hover:border-white/20 transition duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${iconColors[idx % iconColors.length]} flex items-center justify-center border backdrop-blur-sm`}>
                    <FiShield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg capitalize">{role.role_name}</h3>
                    <span className="text-[10px] text-white/30 font-semibold block uppercase">ID: #{role.id}</span>
                  </div>
                </div>

                <p className="text-sm text-white/50 leading-relaxed min-h-[40px]">
                  {role.description || `Designated group profile governing standard tasks, salary details, and system levels.`}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 mt-6 flex items-center justify-between text-xs text-white/30 font-semibold">
                <span className="flex items-center gap-1">
                  <FiUsers />
                  <span>Clearance Group</span>
                </span>
                <span className="text-emerald-400/70">Active</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
