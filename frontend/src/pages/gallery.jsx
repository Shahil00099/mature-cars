import React from "react";

export default function Gallery({ isDark }) {
  const images = [
    { name: "Aero GT Concept", price: "$120,000", url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800" },
    { name: "Phantom Black Edition", price: "$145,000", url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800" },
    { name: "Velocity Roadster", price: "$160,000", url: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=800" },
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      <h1 className="text-4xl font-black mb-2">Vehicle Gallery</h1>
      <p className="opacity-70 mb-10">High-resolution showcase of our active fleet.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {images.map((item, index) => (
          <div key={index} className={`rounded-3xl border overflow-hidden transition-transform hover:-translate-y-2 ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-lg"}`}>
            <img src={item.url} alt={item.name} className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-1">{item.name}</h3>
              <p className="text-blue-500 font-extrabold">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}