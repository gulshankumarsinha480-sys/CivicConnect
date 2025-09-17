// src/components/Navbar.jsx
import React, { useState } from "react";
import { Bell, Sun, Moon, User } from "lucide-react";
import Button from "./Button";

export default function Navbar({ title = "Dashboard" }) {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6 relative">
      {/* Page Title */}
      <h2 className="text-lg font-semibold">{title}</h2>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon">
          <Bell size={18} />
        </Button>

        {/* Profile Dropdown (custom instead of shadcn) */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <User size={18} />
          </Button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg py-1 z-50">
              <button
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                onClick={() => setMenuOpen(false)}
              >
                My Profile
              </button>
              <button
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                onClick={() => setMenuOpen(false)}
              >
                Settings
              </button>
              <button
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                onClick={() => {
                  setMenuOpen(false);
                  // 🔴 TODO: hook into your logout function
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
