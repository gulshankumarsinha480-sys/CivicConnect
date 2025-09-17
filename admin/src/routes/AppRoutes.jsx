// src/routes/AppRoutes.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AdminContext } from "../context/AdminContext";

// Layouts
import AdminLayout from "../components/layout/AdminLayout";
import PublicLayout from "../components/layout/PublicLayout";

// Pages
import Dashboard from "../pages/Dashboard";
import Departments from "../pages/Departments";
import Issues from "../pages/Issues";
import Users from "../pages/Users";
import Notifications from "../pages/Notifications";
import Settings from "../pages/Settings";
import Login from "../pages/Login";

export default function AppRoutes() {
  const { admin, loading } = useContext(AdminContext);

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <Routes>
      {!admin ? (
        <>
          {/* Public routes */}
          <Route
            path="/login"
            element={
              <PublicLayout center>
                <Login />
              </PublicLayout>
            }
          />
          <Route path="*" element={<Navigate to="/login" />} />
        </>
      ) : (
        <>
          {/* Admin routes */}
          <Route
            path="/dashboard"
            element={
              <AdminLayout title="Dashboard">
                <Dashboard />
              </AdminLayout>
            }
          />
          <Route
            path="/departments"
            element={
              <AdminLayout title="Departments">
                <Departments />
              </AdminLayout>
            }
          />
          <Route
            path="/issues"
            element={
              <AdminLayout title="Issues">
                <Issues />
              </AdminLayout>
            }
          />
          <Route
            path="/users"
            element={
              <AdminLayout title="Users">
                <Users />
              </AdminLayout>
            }
          />
          <Route
            path="/notifications"
            element={
              <AdminLayout title="Notifications">
                <Notifications />
              </AdminLayout>
            }
          />
          <Route
            path="/settings"
            element={
              <AdminLayout title="Settings">
                <Settings />
              </AdminLayout>
            }
          />

          {/* Redirect root → dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </>
      )}
    </Routes>
  );
}
