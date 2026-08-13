import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Categories from "./pages/Categories";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

export default function App() {
  const [isDark, setIsDark] = useState(true);

  return (
    <Router>
      <div
        className={`min-h-screen flex flex-col font-sans transition-colors duration-500 ${
          isDark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"
        }`}
      >
        {/* Top Navigation */}
        <Navbar isDark={isDark} setIsDark={setIsDark} />

        {/* Middle Body Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home isDark={isDark} />} />
            <Route path="/gallery" element={<Gallery isDark={isDark} />} />
            <Route path="/categories" element={<Categories isDark={isDark} />} />
            <Route path="/login" element={<Login isDark={isDark} />} />
            <Route path="/profile" element={<Profile isDark={isDark} />} />
          </Routes>
        </main>

        {/* Bottom Footer */}
        <Footer isDark={isDark} />
      </div>
    </Router>
  );
}