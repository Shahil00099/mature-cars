import React from "react";

export default function Categories({ isDark }) {
  const categories = [
    { title: "Electric Supercars", count: "8 Models" },
    { title: "Luxury Sedans", count: "12 Models" },
    { title: "Hyper Coupes", count: "5 Models" },
    { title: "Track Editions", count: "4 Models" },
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      <h1 className="text-4xl font-black mb-2">Vehicle Categories</h1>
      <p className="opacity-70 mb-10">Select a category to view matched vehicles.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <div
            key={i}
            className={`p-8 rounded-3xl border cursor-pointer hover:border-blue-500 transition-all ${
              isDark
                ? "bg-slate-900 border-slate-800"
                : "bg-white border-slate-200 shadow-md"
            }`}
          >
            <h3 className="text-xl font-bold mb-2">{cat.title}</h3>
            <span className="text-sm text-blue-500 font-medium">{cat.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}