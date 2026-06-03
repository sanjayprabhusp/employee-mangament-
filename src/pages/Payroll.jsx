import { useState, useEffect } from "react";
import api from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { FiDollarSign, FiFileText, FiPrinter, FiX, FiCheckCircle } from "react-icons/fi";

export default function Payroll() {
  const [payroll, setPayroll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSlip, setSelectedSlip] = useState(null);

  const fetchPayroll = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/payroll/");
      if (response.data?.status === "success") {
        setPayroll(response.data.data);
      } else {
        setPayroll([]);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch payroll registers from server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayroll();
  }, []);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  const handlePrintSlip = () => {
    window.print();
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Payroll & Compensation</h2>
          <p className="text-xs text-slate-500 mt-1">Monitor wages, bonuses, deductions, and print pay slips</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <span className="w-8 h-8 border-4 border-indigo-600/30 border-t-indigo-600 rounded-full animate-spin inline-block" />
            <p className="text-slate-400 text-xs font-semibold mt-2">Opening payroll books...</p>
          </div>
        ) : error ? (
          <div className="p-6 bg-rose-50 border-b border-rose-200 text-rose-800 text-center font-semibold">
            {error}
          </div>
        ) : payroll.length === 0 ? (
          <div className="p-12 text-center text-slate-500 font-medium">
            No payroll register sheets found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4 pl-6">Employee</th>
                  <th className="p-4">Month/Year</th>
                  <th className="p-4">Basic Salary</th>
                  <th className="p-4">Bonus</th>
                  <th className="p-4">Deductions</th>
                  <th className="p-4">Net Payout</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {payroll.map((pay, idx) => (
                  <tr key={pay.id || idx} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 pl-6 font-bold text-slate-800 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-600">
                        {pay.employee?.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span>{pay.employee}</span>
                    </td>
                    <td className="p-4 text-slate-500 font-medium">
                      {pay.month} ({pay.year})
                    </td>
                    <td className="p-4 text-slate-600 font-semibold">
                      {formatCurrency(pay.basic_salary)}
                    </td>
                    <td className="p-4 text-emerald-600 font-semibold">
                      +{formatCurrency(pay.bonus)}
                    </td>
                    <td className="p-4 text-rose-600 font-semibold">
                      -{formatCurrency(pay.deduction)}
                    </td>
                    <td className="p-4 text-indigo-700 font-bold">
                      {formatCurrency(pay.net_salary)}
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                        pay.status === "Paid" || pay.status === "Processed"
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                          : "bg-amber-50 border-amber-200 text-amber-700"
                      }`}>
                        {pay.status || "Draft"}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <button
                        onClick={() => setSelectedSlip(pay)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-xs font-semibold rounded-xl border border-indigo-100 transition"
                      >
                        <FiFileText className="w-3.5 h-3.5" />
                        <span>Pay Slip</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payslip Overlay Drawer Modal */}
      <AnimatePresence>
        {selectedSlip && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm print:p-0 print:bg-white print:relative">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden print:border-none print:shadow-none"
            >
              {/* Slip header */}
              <div className="bg-slate-900 text-white p-6 md:p-8 flex justify-between items-start print:bg-white print:text-slate-800 print:border-b">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Thiran360AI Solutions</h3>
                  <p className="text-xs text-slate-400 mt-1 print:text-slate-500">Workspace Salary Pay Slip</p>
                </div>
                <div className="flex gap-2 print:hidden">
                  <button
                    onClick={handlePrintSlip}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition border border-slate-700"
                    title="Print Payslip"
                  >
                    <FiPrinter className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setSelectedSlip(null)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition border border-slate-700"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Slip details */}
              <div className="p-6 md:p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block uppercase">Employee Name</span>
                    <span className="font-bold text-slate-800">{selectedSlip.employee}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block uppercase">Payment Period</span>
                    <span className="font-semibold text-slate-800">{selectedSlip.month} &bull; {selectedSlip.year}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block uppercase">Pay Cycle Status</span>
                    <span className="font-bold text-emerald-600">{selectedSlip.status || "Draft"}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block uppercase">Reference ID</span>
                    <span className="font-semibold text-slate-500">TRN-PAY-00{selectedSlip.id}</span>
                  </div>
                </div>

                <div className="border-t border-b border-slate-100 py-6 space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Earnings & Deductions</h4>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600 font-semibold">Basic monthly wages</span>
                      <span className="font-semibold text-slate-800">{formatCurrency(selectedSlip.basic_salary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 font-semibold">Task bonus rewards</span>
                      <span className="font-semibold text-emerald-600">+{formatCurrency(selectedSlip.bonus)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 font-semibold">Bonus deduction penalty</span>
                      <span className="font-semibold text-rose-600">-{formatCurrency(selectedSlip.deduction)}</span>
                    </div>
                  </div>
                </div>

                {/* Net payout */}
                <div className="flex justify-between items-center bg-indigo-50/50 border border-indigo-100 p-5 rounded-2xl">
                  <div>
                    <span className="text-xs text-indigo-700 font-bold block uppercase tracking-wider">Net take-home pay</span>
                    <span className="text-xs text-slate-400">Paid direct to registered bank account</span>
                  </div>
                  <span className="text-2xl font-extrabold text-indigo-800">{formatCurrency(selectedSlip.net_salary)}</span>
                </div>

                <div className="text-[10px] text-slate-400 text-center leading-relaxed">
                  * This payslip is electronically generated by Thiran360AI and does not require an ink signature.
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}