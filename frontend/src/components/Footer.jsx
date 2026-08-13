import React from "react";
import { Link } from "react-router-dom";

export default function Footer({ isDark }) {
  return (
    <footer
      className={`border-t transition-colors duration-300 py-16 ${
        isDark ? "bg-slate-950 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-600"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-xl font-black text-blue-500 uppercase tracking-widest mb-4">
            Mature Cars
          </h3>
          <p className="text-sm leading-relaxed">
            Premium luxury, hypercars, and electric vehicles designed for performance and supreme comfort.
          </p>
        </div>

        <div>
          <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
            Navigation
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
            <li><Link to="/gallery" className="hover:text-blue-500">Gallery</Link></li>
            <li><Link to="/categories" className="hover:text-blue-500">Categories</Link></li>
          </ul>
        </div>

        <div>
          <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
            Account
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/login" className="hover:text-blue-500">Customer & Staff Login</Link></li>
            <li><Link to="/profile" className="hover:text-blue-500">My Profile</Link></li>
          </ul>
        </div>

        <div>
          <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
            Newsletter
          </h4>
          <p className="text-xs mb-3">Subscribe for exclusive vehicle updates.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter email"
              className={`px-3 py-2 text-sm rounded-lg border w-full outline-none ${
                isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
              }`}
            />
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-slate-800/50 text-xs text-center">
        © 2026 Mature Cars Inc. All rights reserved.
      </div>
    </footer>
  );
}