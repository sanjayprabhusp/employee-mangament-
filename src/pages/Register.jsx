import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiLock, FiUser, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Register() {
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Registration Successful!");
      nav("/dashboard");
    }, 1000);
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        staggerChildren: 0.08,
        delayChildren: 0.1,
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full backdrop-blur-2xl bg-white/5 border border-white/15 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden relative"
    >
      {/* Subtle top edge glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      <div className="p-8 sm:p-10 relative z-10">
        <motion.div variants={itemVariants} className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/25 border border-white/10">
            <span className="text-white font-extrabold text-2xl tracking-tighter">T</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight bg-clip-text bg-gradient-to-b from-white to-white/70">
            Create Account
          </h1>
          <p className="text-slate-400 text-sm mt-2 font-medium">Join Thiran360AI Corporate Hub</p>
        </motion.div>

        <form onSubmit={submit} className="space-y-4">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-rose-200 text-xs font-semibold text-center backdrop-blur-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Username Input */}
          <motion.div variants={itemVariants} className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block pl-1">
              Username
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                <FiUser className="w-5 h-5" />
              </span>
              <input
                type="text"
                required
                placeholder="E.g. thiran_admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/35 focus:border-indigo-400/50 transition-all text-white placeholder-slate-500 text-sm font-medium"
              />
            </div>
          </motion.div>

          {/* Password Input */}
          <motion.div variants={itemVariants} className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block pl-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                <FiLock className="w-5 h-5" />
              </span>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/35 focus:border-indigo-400/50 transition-all text-white placeholder-slate-500 text-sm font-medium"
              />
            </div>
          </motion.div>

          {/* Confirm Password Input */}
          <motion.div variants={itemVariants} className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block pl-1">
              Confirm Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                <FiLock className="w-5 h-5" />
              </span>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/35 focus:border-indigo-400/50 transition-all text-white placeholder-slate-500 text-sm font-medium"
              />
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.button
            variants={itemVariants}
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-3.5 px-4 rounded-2xl transition duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20 mt-8 cursor-pointer"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Create Account</span>
                <FiArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>

          {/* Redirection */}
          <motion.p variants={itemVariants} className="text-center text-slate-400 text-sm mt-6 font-medium">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-400 font-bold hover:text-indigo-300 hover:underline transition-colors">
              Sign In
            </Link>
          </motion.p>
        </form>
      </div>
    </motion.div>
  );
}