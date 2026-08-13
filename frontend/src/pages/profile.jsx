import React from "react";

export default function Profile({ isDark }) {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-6">
      <div className={`p-8 rounded-3xl border ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-lg"}`}>
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-2xl font-bold text-white">
            MC
          </div>
          <div>
            <h1 className="text-2xl font-black">Alex Vance</h1>
            <p className="text-sm text-blue-500 font-semibold">Customer Account</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold">Saved Test Drives</h3>
          <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
            <p className="font-semibold">Mature Turbo GT</p>
            <p className="text-xs opacity-70">Scheduled for Tomorrow at 2:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}