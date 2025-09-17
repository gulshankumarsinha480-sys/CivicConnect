import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./pages/About";


import Home from "./pages/Home";
import ReportIssue from "./pages/ReportIssue";
import MyReports from "./pages/MyReports";
import IssueDetails from "./pages/IssueDetails";
import MapView from "./pages/MapView";   // ✅ fixed
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import TrackIssues from "./pages/TrackIssues"; 
import Contact from "./pages/Contact";  // ✅ added

import { Toaster } from "react-hot-toast"; // ✅ added for toast messages
import ForgotPassword from "./pages/ForgotPassword";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} /> {/* ✅ new route */}
          <Route path="/report" element={<ReportIssue />} />
          <Route path="/my-reports" element={<MyReports />} />
          <Route path="/track" element={<TrackIssues />} /> 
          <Route path="/issue/:id" element={<IssueDetails />} />
          <Route path="/map" element={<MapView />} />  {/* ✅ fixed */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <Footer />
      <Toaster position="top-right" /> {/* ✅ added */}
    </div>
  );
};

export default App;
