import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { motion } from "framer-motion";
import { FiArrowLeft, FiSave, FiAlertCircle } from "react-icons/fi";

export default function AddEmployee() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: "",
    employee_id: "",
    email: "",
    phone: "",
    designation: "",
    department: "",
    role: "",
    salary: "",
    status: "Active",
    joining_date: new Date().toISOString().split("T")[0]
  });

  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loadingOptions, setLoadingOptions] = useState(true);

  // Fetch roles and departments for dropdown binding
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        setLoadingOptions(true);
        const [deptsRes, rolesRes] = await Promise.all([
          api.get("/departments/"),
          api.get("/roles/")
        ]);

        if (deptsRes.data?.status === "success") {
          setDepartments(deptsRes.data.data);
        }
        if (rolesRes.data?.status === "success") {
          setRoles(rolesRes.data.data);
        }
      } catch (err) {
        console.error("Failed to load select options", err);
      } finally {
        setLoadingOptions(false);
      }
    };
    fetchOptions();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitting(true);

    try {
      await api.post("/employees/", formData);
      alert("Employee profile successfully generated!");
      navigate("/employees");
    } catch (err) {
      console.error(err);
      setSubmitError(
        err.response?.data?.detail || 
        err.response?.data?.message || 
        err.message || 
        "Failed to add employee. Please ensure Employee ID is unique."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400/30 transition text-white placeholder-white/30";
  const labelClass = "text-xs font-bold text-white/50 uppercase tracking-wider block";
  const selectClass = "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400/30 transition text-white/80 cursor-pointer";

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16">
      {/* Back button link */}
      <button
        onClick={() => navigate("/employees")}
        className="flex items-center gap-2 text-white/40 hover:text-white text-sm font-semibold transition"
      >
        <FiArrowLeft />
        <span>Back to Employees</span>
      </button>

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-xl bg-white/[0.07] rounded-3xl border border-white/10 shadow-2xl p-6 md:p-10"
      >
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white">Onboard New Employee</h2>
          <p className="text-sm text-white/40 mt-1">Please fill in their active profile details and credentials</p>
        </div>

        {submitError && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-2xl flex items-center gap-3 mb-6 backdrop-blur-sm">
            <FiAlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-semibold">{submitError}</span>
          </div>
        )}

        <form onSubmit={submit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label className={labelClass}>Full Name *</label>
              <input name="name" type="text" required value={formData.name} onChange={handleChange} placeholder="E.g. Sanjay Prabhu" className={inputClass} />
            </div>

            {/* Employee ID */}
            <div className="space-y-2">
              <label className={labelClass}>Employee ID *</label>
              <input name="employee_id" type="text" required value={formData.employee_id} onChange={handleChange} placeholder="E.g. EMP004" className={inputClass} />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className={labelClass}>Email Address *</label>
              <input name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="E.g. sanjay@thiran360ai.com" className={inputClass} />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className={labelClass}>Phone Number</label>
              <input name="phone" type="text" value={formData.phone} onChange={handleChange} placeholder="E.g. 9876543210" className={inputClass} />
            </div>

            {/* Designation */}
            <div className="space-y-2">
              <label className={labelClass}>Designation *</label>
              <input name="designation" type="text" required value={formData.designation} onChange={handleChange} placeholder="E.g. Senior Frontend Engineer" className={inputClass} />
            </div>

            {/* Salary */}
            <div className="space-y-2">
              <label className={labelClass}>Basic Monthly Salary (₹) *</label>
              <input name="salary" type="number" required value={formData.salary} onChange={handleChange} placeholder="E.g. 60000" className={inputClass} />
            </div>

            {/* Department */}
            <div className="space-y-2">
              <label className={labelClass}>Department</label>
              <select name="department" value={formData.department} onChange={handleChange} className={selectClass}>
                <option value="" className="bg-slate-900">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.name} className="bg-slate-900">{dept.name} ({dept.location})</option>
                ))}
              </select>
            </div>

            {/* Role */}
            <div className="space-y-2">
              <label className={labelClass}>Access Role</label>
              <select name="role" value={formData.role} onChange={handleChange} className={selectClass}>
                <option value="" className="bg-slate-900">Select Role</option>
                {roles.map((r) => (
                  <option key={r.id} value={r.role_name} className="bg-slate-900">{r.role_name}</option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="space-y-2">
              <label className={labelClass}>Employment Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className={selectClass}>
                <option value="Active" className="bg-slate-900">Active</option>
                <option value="Inactive" className="bg-slate-900">Inactive</option>
              </select>
            </div>

            {/* Joining Date */}
            <div className="space-y-2">
              <label className={labelClass}>Joining Date</label>
              <input name="joining_date" type="date" required value={formData.joining_date} onChange={handleChange} className={inputClass} />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 pt-6 border-t border-white/10">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-3.5 px-6 rounded-2xl transition duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/25"
            >
              <FiSave />
              <span>{submitting ? "Saving record..." : "Onboard Employee"}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate("/employees")}
              className="px-6 py-3.5 border border-white/15 hover:bg-white/5 text-white/70 rounded-2xl font-semibold transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}