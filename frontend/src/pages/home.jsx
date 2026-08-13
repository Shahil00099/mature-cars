import React, { useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, Zap, ShieldCheck, Gauge, CheckCircle2, ChevronRight, Activity } from "lucide-react";

export default function Home({ isDark }) {
  // Color Customizer State
  const [selectedColor, setSelectedColor] = useState("red");

  const colors = [
    { name: "Guards Red", id: "red", hex: "#e11d48", body: "#be123c", accent: "#f43f5e", glow: "rgba(225, 29, 72, 0.6)" },
    { name: "Racing Yellow", id: "yellow", hex: "#eab308", body: "#ca8a04", accent: "#fde047", glow: "rgba(234, 179, 8, 0.6)" },
    { name: "Carrera White", id: "white", hex: "#f8fafc", body: "#e2e8f0", accent: "#ffffff", glow: "rgba(255, 255, 255, 0.7)" },
    { name: "Gentian Blue", id: "blue", hex: "#2563eb", body: "#1d4ed8", accent: "#60a5fa", glow: "rgba(37, 99, 235, 0.6)" },
  ];

  const activeColorObj = colors.find((c) => c.id === selectedColor);

  // Scroll Driven Track Physics
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const carX = useTransform(smoothProgress, [0, 1], ["0%", "70%"]);

  return (
    <div className={`min-h-screen font-sans ${isDark ? "bg-[#090a0f] text-white" : "bg-slate-100 text-slate-900"}`}>
      
      {/* 1. PORSCHE MOTORSPORT HERO BANNER */}
      <section className="relative pt-32 pb-20 min-h-[92vh] flex flex-col justify-center items-center px-6 text-center max-w-7xl mx-auto overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-red-500 text-xs font-mono font-bold uppercase tracking-[0.3em] mb-6 px-4 py-1.5 rounded-full border border-red-500/20 bg-red-500/10"
        >
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          <span>Porsche Telemetry Vision</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl sm:text-8xl md:text-9xl font-black mb-6 tracking-tighter uppercase leading-[0.9]"
        >
          Driven By <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-amber-400">
            Performance.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-base sm:text-xl opacity-70 mb-12 max-w-2xl font-light tracking-wide"
        >
          Raw motorsport engineering meets electric precision. Designed for maximum downforce, dynamic chassis control, and endurance track physics.
        </motion.p>

        {/* Telemetry Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full mb-16"
        >
          <TelemetryBadge isDark={isDark} title="0 - 100 KM/H" value="1.95s" sub="Launch Control" />
          <TelemetryBadge isDark={isDark} title="TOP SPEED" value="350 KM/H" sub="Active Aero" />
          <TelemetryBadge isDark={isDark} title="MAX POWER" value="1,100 PS" sub="Overboost Torque" />
          <TelemetryBadge isDark={isDark} title="DOWNFORCE" value="850 KG" sub="@ 250 KM/H" />
        </motion.div>

        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest animate-bounce opacity-60">
          <span>Scroll track to navigate</span>
          <ArrowDown className="w-4 h-4 text-red-500" />
        </div>
      </section>

      {/* 2. MOTORSPORT FINISH SELECTOR */}
      <section className="max-w-xl mx-auto px-6 mb-4 text-center relative z-40">
        <span className="text-xs font-mono uppercase font-bold text-slate-400 tracking-widest mb-3 block">
          Custom Motorsport Livery
        </span>
        <div className={`inline-flex items-center gap-4 p-3 rounded-full border backdrop-blur-xl ${isDark ? "bg-slate-900/90 border-slate-800" : "bg-white/90 border-slate-200 shadow-xl"}`}>
          {colors.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedColor(c.id)}
              className={`w-9 h-9 rounded-full transition-all relative ${
                selectedColor === c.id
                  ? "scale-125 ring-2 ring-red-500 ring-offset-2 ring-offset-slate-950 shadow-lg"
                  : "hover:scale-110 opacity-70"
              }`}
              style={{ backgroundColor: c.hex }}
              title={c.name}
            />
          ))}
        </div>
      </section>

      {/* 3. TRACK & VISIBLE CAR RENDER */}
      <div className="sticky top-1/2 -translate-y-1/2 z-30 w-full overflow-hidden py-16">
        <div className="relative w-full h-64 max-w-7xl mx-auto px-6">
          {/* Race Track Kerb / Asphalt Line */}
          <div className="absolute bottom-6 left-0 right-0 h-2 bg-slate-800 flex overflow-hidden">
            <div className="w-full h-full bg-[linear-gradient(90deg,#ef4444_25%,#ffffff_25%,#ffffff_50%,#ef4444_50%,#ef4444_75%,#ffffff_75%)] bg-[length:60px_100%]" />
          </div>

          {/* Animated Vehicle Group */}
          <motion.div style={{ left: carX }} className="absolute bottom-8 w-[320px] sm:w-[460px] md:w-[560px]">
            <div className="relative w-full h-full">
              
              {/* Chassis Ground Shadow */}
              <div className="absolute -bottom-3 left-[5%] right-[5%] h-8 bg-black/80 blur-lg rounded-full pointer-events-none" />

              {/* Laser Headlight Beams */}
              {isDark && (
                <>
                  <div
                    className="absolute right-[-45%] bottom-[15%] w-[280px] sm:w-[420px] h-32 pointer-events-none origin-left z-10 opacity-90 transition-all duration-500"
                    style={{
                      background: `linear-gradient(90deg, rgba(255,255,255,0.95) 0%, ${activeColorObj.glow} 45%, rgba(0,0,0,0) 100%)`,
                      clipPath: "polygon(0 40%, 100% 0%, 100% 100%, 0 60%)",
                      filter: "blur(3px)",
                    }}
                  />
                  <div className="absolute right-[5%] bottom-[38%] w-4 h-4 rounded-full bg-white shadow-[0_0_20px_6px_#ef4444] z-30" />
                </>
              )}

              {/* GUARANTEED VISIBLE GT RACER VECTOR SVG */}
              <svg
                viewBox="0 0 600 220"
                className="w-full h-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] relative z-20"
              >
                {/* Large GT Rear Wing */}
                <path d="M 50 80 L 120 80 L 100 60 L 30 60 Z" fill="#0f172a" />
                <path d="M 70 80 L 75 110 M 105 80 L 100 110" stroke="#ef4444" strokeWidth="5" />

                {/* Main Chassis Body */}
                <path
                  d="M 40 145 
                     C 60 145, 100 145, 120 115 
                     C 150 85, 230 65, 340 70 
                     C 400 72, 470 95, 520 120 
                     C 550 135, 560 148, 540 155 
                     C 510 165, 60 165, 40 145 Z"
                  fill={activeColorObj.body}
                  className="transition-colors duration-500"
                />

                {/* Roofline Glass Cockpit */}
                <path
                  d="M 170 92 
                     C 210 70, 300 68, 350 82 
                     C 380 90, 420 108, 440 118 
                     L 160 118 Z"
                  fill="#020617"
                />

                {/* Windshield Reflection */}
                <path
                  d="M 250 75 C 300 75, 350 85, 380 98 L 370 115 L 245 115 Z"
                  fill={activeColorObj.accent}
                  opacity="0.3"
                />

                {/* Racing Livery Accent Line */}
                <path
                  d="M 110 130 C 220 125, 360 120, 500 138"
                  stroke="#ffffff"
                  strokeWidth="4"
                  fill="none"
                  opacity="0.9"
                />

                {/* Front Headlight Assembly */}
                <polygon points="505,128 535,135 510,142" fill="#ffffff" />

                {/* Rear Wheel */}
                <circle cx="130" cy="155" r="38" fill="#020617" stroke="#334155" strokeWidth="6" />
                <circle cx="130" cy="155" r="24" fill="#0f172a" stroke="#ef4444" strokeWidth="3" />
                <circle cx="130" cy="155" r="8" fill="#64748b" />

                {/* Front Wheel */}
                <circle cx="440" cy="155" r="38" fill="#020617" stroke="#334155" strokeWidth="6" />
                <circle cx="440" cy="155" r="24" fill="#0f172a" stroke="#ef4444" strokeWidth="3" />
                <circle cx="440" cy="155" r="8" fill="#64748b" />
              </svg>

            </div>
          </motion.div>
        </div>
      </div>

      {/* 4. MOTORSPORT FEATURE SECTIONS */}
      <section className="relative z-40 max-w-6xl mx-auto px-6 space-y-28 py-36">
        <FeatureCard
          isDark={isDark}
          tag="01 // TELEMETRY & POWERTRAIN"
          title="Sequential Dual-Clutch Vectoring"
          description="Instant shift dynamics with zero torque interruption. Delivering maximum traction out of sharp corners."
          price="$185,000"
        />

        <FeatureCard
          isDark={isDark}
          tag="02 // AERODYNAMICS & DOWNTOWN"
          title="Active Carbon Rear Wing"
          description="Dual-plane wing with dynamic DRS flap reduces drag on straights and provides stability under heavy braking."
          price="$210,000"
        />
      </section>

    </div>
  );
}

function TelemetryBadge({ isDark, title, value, sub }) {
  return (
    <div className={`p-5 rounded-2xl border text-left backdrop-blur-md ${isDark ? "bg-slate-900/60 border-slate-800 text-white" : "bg-white border-slate-200 shadow-lg"}`}>
      <span className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-widest block mb-1">{title}</span>
      <span className="text-2xl sm:text-3xl font-black tracking-tight block uppercase">{value}</span>
      <span className="text-xs opacity-60 font-medium block mt-1">{sub}</span>
    </div>
  );
}

function FeatureCard({ isDark, tag, title, description, price }) {
  return (
    <div className={`p-8 sm:p-12 rounded-3xl border transition-all duration-300 backdrop-blur-md ${isDark ? "bg-slate-900/80 border-slate-800 text-white shadow-2xl" : "bg-white border-slate-200 text-slate-900 shadow-xl"}`}>
      <span className="text-xs font-mono font-bold text-red-500 uppercase tracking-widest block mb-3">{tag}</span>
      <h3 className="text-3xl sm:text-4xl font-black mb-4 uppercase">{title}</h3>
      <p className="opacity-70 leading-relaxed mb-8 max-w-2xl text-base">{description}</p>
      <div className="flex items-center justify-between pt-6 border-t border-slate-800/50">
        <span className="text-3xl font-black text-red-500">{price}</span>
        <button className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl text-sm font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-red-500/30 transition-transform active:scale-95">
          <span>Configure Fleet</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}