import React, { useState } from "react";
// Single clean import for HashRouter (required for GitHub Pages)
import { HashRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";

export default function App() {
  const [isDark, setIsDark] = useState(true);

  return (
    <Router>
      <div
        className={`min-h-screen flex flex-col font-sans transition-colors duration-500 ${
          isDark ? "bg-[#090a0f] text-white" : "bg-slate-100 text-slate-900"
        }`}
      >
        <Navbar isDark={isDark} setIsDark={setIsDark} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home isDark={isDark} />} />
          </Routes>
        </main>

        <Footer isDark={isDark} />
      </div>
    </Router>
  );
}