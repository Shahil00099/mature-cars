import React, { useState } from "react";

export default function Login({ isDark }) {
  const [role, setRole] = useState("customer"); // 'customer' or 'staff'

  return (
    <div className="pt-28 pb-20 min-h-[85vh] flex items-center justify-center px-6">
      <div className={`w-full max-w-md p-8 rounded-3xl border ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-xl"}`}>
        <div className="flex bg-slate-800/50 p-1 rounded-xl mb-6">
          <button
            onClick={() => setRole("customer")}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${role === "customer" ? "bg-blue-600 text-white" : "text-slate-400"}`}
          >
            Customer
          </button>
          <button
            onClick={() => setRole("staff")}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${role === "staff" ? "bg-blue-600 text-white" : "text-slate-400"}`}
          >
            Staff Portal
          </button>
        </div>

        <h2 className="text-2xl font-black mb-2 uppercase">{role} Login</h2>
        <p className="text-xs opacity-70 mb-6">Access your {role} dashboard and details.</p>

        <form className="space-y-4">
          <div>
            <label className="text-xs font-semibold block mb-1">Email Address</label>
            <input type="email" placeholder="user@maturecars.com" className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`} />
          </div>
          <div>
            <label className="text-xs font-semibold block mb-1">Password</label>
            <input type="password" placeholder="••••••••" className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`} />
          </div>
          <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm transition-transform active:scale-95">
            Sign In as {role === "customer" ? "Customer" : "Staff"}
          </button>
        </form>
      </div>
    </div>
  );
}