import React, { useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Sun, Moon, ShoppingBag, ArrowDown } from "lucide-react";

export default function ScrollCar() {
  const [isDark, setIsDark] = useState(true);

  // Track page scroll progress
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001,
  });

  // Map scroll progress to horizontal translation
  const carX = useTransform(smoothProgress, [0, 1], ["-5%", "65%"]);

  return (
    <div
      className={`min-h-[350vh] transition-colors duration-700 font-sans ${
        isDark ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
          isDark
            ? "bg-slate-950/80 border-slate-800 text-white"
            : "bg-white/80 border-slate-200 text-slate-900"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="text-2xl font-black uppercase tracking-widest text-blue-500">
            Mature Cars
          </span>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-3 rounded-full transition-all ${
                isDark
                  ? "bg-slate-800 text-yellow-400 hover:bg-slate-700"
                  : "bg-slate-200 text-slate-800 hover:bg-slate-300"
              }`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-full flex items-center gap-2 shadow-lg shadow-blue-500/20">
              <ShoppingBag className="w-4 h-4" />
              <span>Cart (0)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center px-6 pt-20 text-center max-w-4xl mx-auto">
        <span className="text-blue-500 text-xs font-mono font-bold uppercase tracking-widest mb-3">
          Photorealistic Visuals
        </span>
        <h1 className="text-5xl sm:text-7xl font-black mb-6 tracking-tight">
          Engineering Meets Elegance.
        </h1>
        <p className="text-lg opacity-70 mb-10 max-w-xl">
          Scroll down to experience smooth driving physics and turn on dark mode to see dynamic LED matrix light beams.
        </p>
        <div className="flex items-center gap-2 text-sm font-semibold animate-bounce opacity-60">
          <span>Scroll to explore</span>
          <ArrowDown className="w-4 h-4" />
        </div>
      </section>

      {/* Sticky Realistic Track Container */}
      <div className="sticky top-1/2 -translate-y-1/2 z-30 w-full overflow-hidden py-12">
        <div className="relative w-full h-48 max-w-7xl mx-auto px-6">
          
          {/* Photorealistic Road Base */}
          <div
            className={`absolute bottom-6 left-0 right-0 h-1.5 transition-colors duration-500 ${
              isDark
                ? "bg-gradient-to-r from-transparent via-slate-700 to-transparent shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                : "bg-gradient-to-r from-transparent via-slate-300 to-transparent"
            }`}
          />

          {/* Scrolling Car Group */}
          <motion.div
            style={{ left: carX }}
            className="absolute bottom-6 w-[320px] sm:w-[480px] md:w-[560px]"
          >
            <div className="relative w-full">
              
              {/* Ground Shadow under the car */}
              <div className="absolute -bottom-2 left-[5%] right-[5%] h-6 bg-black/60 blur-md rounded-full pointer-events-none" />

              {/* DARK MODE: REALISTIC HEADLIGHT EFFECTS */}
              {isDark && (
                <>
                  {/* Primary Light Beam Cone */}
                  <div
                    className="absolute right-[-45%] bottom-[15%] w-[380px] sm:w-[520px] h-32 pointer-events-none origin-left z-10 opacity-90"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255, 255, 255, 0.95) 0%, rgba(224, 242, 254, 0.45) 30%, rgba(56, 189, 248, 0.12) 65%, rgba(0,0,0,0) 100%)",
                      clipPath: "polygon(0 42%, 100% 0%, 100% 100%, 0 58%)",
                      filter: "blur(2px)",
                    }}
                  />

                  {/* Ground Light Projection (Illuminating the road ahead) */}
                  <div
                    className="absolute right-[-35%] -bottom-1 w-[320px] sm:w-[420px] h-8 pointer-events-none z-10 opacity-70"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, rgba(224, 242, 254, 0.5) 0%, rgba(56, 189, 248, 0.15) 50%, rgba(0,0,0,0) 80%)",
                      filter: "blur(6px)",
                    }}
                  />

                  {/* Lens Flare Glow at the Bulb */}
                  <div className="absolute right-[8%] bottom-[38%] w-4 h-4 rounded-full bg-white shadow-[0_0_20px_6px_#38bdf8] z-20" />
                  <div className="absolute right-[8%] bottom-[38%] w-8 h-8 -mr-2 -mb-2 rounded-full bg-blue-300/40 blur-sm z-20" />
                </>
              )}

              {/* Photorealistic Transparent PNG Car */}
              <img
                src="https://pngimg.com/d/porsche_PNG10621.png"
                alt="Realistic Sports Car"
                className="w-full h-auto object-contain relative z-20 filter drop-shadow-xl select-none pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Feature Showcase Section */}
      <section className="relative z-40 max-w-4xl mx-auto px-6 space-y-36 py-24">
        <ProductCard
          isDark={isDark}
          tag="01 // Aerodynamics"
          title="Active Carbon Body Work"
          description="Precision-molded body contours reduce wind drag down to an ultra-efficient 0.20 Cd."
          price="$115,000"
        />
        <ProductCard
          isDark={isDark}
          tag="02 // Vision System"
          title="HD Matrix Laser Headlights"
          description="Projects high-definition illumination onto the road while shielding oncoming drivers from glare."
          price="$132,000"
        />
        <ProductCard
          isDark={isDark}
          tag="03 // Performance"
          title="Tri-Motor Powertrain"
          description="Instant 1,020 horsepower capable of launching from 0-60 mph in under 2.0 seconds."
          price="$148,000"
        />
      </section>
    </div>
  );
}

function ProductCard({ isDark, tag, title, description, price }) {
  return (
    <div
      className={`p-8 sm:p-10 rounded-3xl border transition-all duration-300 backdrop-blur-md ${
        isDark
          ? "bg-slate-900/80 border-slate-800 text-white shadow-2xl shadow-black/50"
          : "bg-white/90 border-slate-200 text-slate-900 shadow-xl"
      }`}
    >
      <span className="text-xs font-mono font-bold text-blue-500 uppercase tracking-wider">
        {tag}
      </span>
      <h3 className="text-3xl font-bold mt-2 mb-3">{title}</h3>
      <p className="opacity-70 leading-relaxed mb-6">{description}</p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-black">{price}</span>
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-500/30 transition-transform active:scale-95">
          Configure Vehicle
        </button>
      </div>
    </div>
  );
}