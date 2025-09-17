// src/context/AdminContext.jsx
import { createContext, useState, useEffect, useContext } from "react";

export const AdminContext = createContext();

export function useAdmin() {
  return useContext(AdminContext);
}

export default function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [theme, setTheme] = useState("light");

  // ✅ default system settings
  const [settings, setSettings] = useState({
    siteName: "Civic Reporting",
    adminEmail: "admin@city.gov",
    siteDesc: "Report and track civic issues in your city",
    language: "English",
    timezone: "Asia/Kolkata",
    theme: "Light",
    maxIssues: 10,
    autoAssign: true,
    allowAnon: false,
    requirePhone: false,
    categories: ["Road", "Water", "Electricity"],
    priorities: ["Low", "Medium", "High"],
  });

  useEffect(() => {
    // check if token exists → auto login
    const token = localStorage.getItem("token");
    if (token) {
      setAdmin({ email: "admin@demo.com", name: "Admin User" });
    }
    setLoading(false);
  }, []);

  // ✅ simplified login (accepts any credentials)
  const login = async (credentials) => {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // fake delay
    const user = { email: credentials.email, name: "Admin User" };
    localStorage.setItem("token", "fake-token-123");
    setAdmin(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setAdmin(null);
  };

  const fetchNotifications = async () => {
    // fake empty notifications for now
    setNotifications([]);
  };

  const updateProfile = async (updatedData) => {
    setAdmin((prev) => ({ ...prev, ...updatedData }));
    return updatedData;
  };

  // ✅ settings updater
  const updateSettings = (updates) => {
    setSettings((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  return (
    <AdminContext.Provider
      value={{
        admin,
        loading,
        login,
        logout,
        notifications,
        fetchNotifications,
        theme,
        setTheme,
        updateProfile,
        settings,
        updateSettings,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}
