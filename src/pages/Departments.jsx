import { useState, useEffect } from "react";
import api from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMapPin, FiBriefcase, FiAlertCircle } from "react-icons/fi";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/departments/");
      if (response.data?.status === "success") {
        setDepartments(response.data.data);
      } else {
        setDepartments([]);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch departments from the server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await api.post("/departments/", {
        name,
        location,
        description
      });
      if (response.status === 201 || response.data?.status === "success") {
        alert("Department successfully created!");
        setName("");
        setLocation("");
        setDescription("");
        setShowAddForm(false);
        fetchDepartments();
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to create department");
    } finally {
      setSubmitting(false);
    }
  };

  // Gradient palettes for department cards
  const gradients = [
    "from-indigo-500/20 to-purple-500/20",
    "from-cyan-500/20 to-blue-500/20",
    "from-emerald-500/20 to-teal-500/20",
    "from-rose-500/20 to-pink-500/20",
    "from-amber-500/20 to-orange-500/20",
    "from-violet-500/20 to-fuchsia-500/20",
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
          <h2 className="text-xl font-bold text-white">Departments & Teams</h2>
          <p className="text-xs text-white/50 mt-1">Manage corporate branches, office locations, and specialization fields</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition shadow-lg shadow-indigo-500/25 self-start sm:self-auto"
        >
          <FiPlus className="w-4 h-4" />
          <span>New Department</span>
        </button>
      </motion.div>

      {/* Add Department Form Drawer */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="backdrop-blur-xl bg-white/[0.07] border border-white/10 rounded-2xl p-6 shadow-lg overflow-hidden"
          >
            <h3 className="text-lg font-bold text-white mb-4">Add Department</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider block">Department Name *</label>
                <input type="text" required placeholder="E.g. Engineering" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider block">Location/Branch *</label>
                <input type="text" required placeholder="E.g. Coimbatore" value={location} onChange={(e) => setLocation(e.target.value)} className={inputClass} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider block">Description</label>
                <input type="text" placeholder="Optional details" value={description} onChange={(e) => setDescription(e.target.value)} className={inputClass} />
              </div>

              <div className="md:col-span-3 flex justify-end gap-3 mt-4 border-t border-white/10 pt-4">
                <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2.5 border border-white/15 text-white/70 rounded-xl font-semibold text-sm transition hover:bg-white/5">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl font-semibold text-sm transition disabled:opacity-50 shadow-lg shadow-indigo-500/25">
                  {submitting ? "Saving..." : "Create"}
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
            <div key={n} className="h-52 backdrop-blur-xl bg-white/5 animate-pulse rounded-3xl border border-white/10" />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-2xl text-center font-semibold backdrop-blur-xl">
          {error}
        </div>
      ) : departments.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 p-12 rounded-2xl border border-white/10 text-center text-white/40 font-medium">
          No departments registered in control center.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.id || index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="backdrop-blur-xl bg-white/[0.07] rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between hover:bg-white/[0.12] hover:border-white/20 transition duration-300 group"
            >
              {/* Gradient accent header */}
              <div className={`h-32 bg-gradient-to-br ${gradients[index % gradients.length]} relative flex items-end p-6`}>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/60 to-transparent" />
                <div className="relative z-10">
                  <h3 className="text-xl font-extrabold text-white">{dept.name}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-white/70 mt-1 font-semibold">
                    <FiMapPin className="w-3.5 h-3.5" />
                    <span>{dept.location}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-white/50 leading-relaxed min-h-[48px]">
                  {dept.description || `Specialized operations department focused on ${dept.name} services and client consulting.`}
                </p>
              </div>

              <div className="p-6 pt-0">
                <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs text-white/30 font-semibold">
                  <span className="flex items-center gap-1">
                    <FiBriefcase />
                    <span>Workspace Active</span>
                  </span>
                  <span>ID: #{dept.id}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}