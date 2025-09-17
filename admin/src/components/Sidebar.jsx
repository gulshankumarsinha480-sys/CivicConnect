// src/components/layouts/Sidebar.jsx
import {
  LayoutDashboard,
  Building2,
  FileText,
  Users,
  Bell,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  {
    section: "Main Navigation",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/" },
      { name: "Departments", icon: Building2, path: "/departments" },
      { name: "Issues", icon: FileText, path: "/issues" },
    ],
  },
  {
    section: "Administration",
    items: [
      { name: "Users", icon: Users, path: "/users" },
      { name: "Notifications", icon: Bell, path: "/notifications" },
      { name: "Settings", icon: Settings, path: "/settings" },
    ],
  },
];

export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-white border-r flex flex-col">
      {/* Logo + Title */}
      <div className="p-6 border-b">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold">Civic Admin</h1>
            <p className="text-sm text-gray-500">Reporting System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        {navItems.map((section, idx) => (
          <div key={idx}>
            <p className="text-xs font-semibold text-gray-500 mb-2">
              {section.section}
            </p>
            <div className="space-y-1">
              {section.items.map((item, i) => (
                <NavLink
                  key={i}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? "bg-black text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
}
