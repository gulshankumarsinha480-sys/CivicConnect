import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Menu, X } from "lucide-react"; // hamburger & close icons
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow px-6 lg:px-20 py-4 flex justify-between items-center relative">
      {/* Logo - now clickable */}
      <NavLink to="/" className="text-xl font-bold text-primary">
        CivicConnect
      </NavLink>

      {/* Desktop Menu */}
      <div className="space-x-6 hidden md:flex">
        <NavLink to="/report" className="hover:text-primary">Report Issue</NavLink>
        <NavLink to="/track" className="hover:text-primary">Track Issues</NavLink>
        <NavLink to="/dashboard" className="hover:text-primary">Community Dashboard</NavLink>
        <NavLink to="/about" className="hover:text-primary">About</NavLink>
        <NavLink to="/contact" className="hover:text-primary">Contact</NavLink>
      </div>

      {/* Desktop Auth Button */}
      <div className="hidden md:block">
        {user ? (
          <button
            onClick={logout}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Logout
          </button>
        ) : (
          <NavLink
            to="/login"
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Get Started
          </NavLink>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden focus:outline-none"
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown with Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Dark Overlay */}
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)} // close on overlay click
            />

            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col p-4 space-y-4 md:hidden z-50"
            >
              <NavLink to="/report" onClick={() => setMenuOpen(false)}>Report Issue</NavLink>
              <NavLink to="/track" onClick={() => setMenuOpen(false)}>Track Issues</NavLink>
              <NavLink to="/dashboard" onClick={() => setMenuOpen(false)}>Community Dashboard</NavLink>
              <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
              <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>

              {user ? (
                <button
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                >
                  Logout
                </button>
              ) : (
                <NavLink
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 text-center"
                >
                  Get Started
                </NavLink>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
