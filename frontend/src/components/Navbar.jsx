import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Sun, Moon, ShoppingBag, User } from "lucide-react";

export default function Navbar({ isDark, setIsDark }) {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
    { name: "Categories", path: "/categories" },
    { name: "Login / Register", path: "/login" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        isDark
          ? "bg-slate-950/80 border-slate-800 text-white"
          : "bg-white/80 border-slate-200 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black uppercase tracking-widest text-blue-500">
          Mature Cars
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-blue-500"
                    : isDark
                    ? "text-slate-300 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-2.5 rounded-full transition-all ${
              isDark
                ? "bg-slate-800 text-yellow-400 hover:bg-slate-700"
                : "bg-slate-100 text-slate-800 hover:bg-slate-200"
            }`}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Link
            to="/profile"
            className={`p-2.5 rounded-full transition-all ${
              isDark
                ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                : "bg-slate-100 text-slate-800 hover:bg-slate-200"
            }`}
          >
            <User className="w-5 h-5" />
          </Link>

          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-full flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            <span>Cart (0)</span>
          </button>
        </div>
      </div>
    </header>
  );
}