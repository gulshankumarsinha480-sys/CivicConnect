// src/pages/Users.jsx
import React, { useState, useEffect, useRef } from "react";
import {
  User,
  Mail,
  Phone,
  MoreVertical,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

// mock data
const mockUsers = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@city.gov",
    phone: "(555) 000-0000",
    role: "admin",
    status: "active",
    department: "-",
    lastLogin: "2025-01-12",
    created: "2024-01-01",
  },
  {
    id: 2,
    name: "John Smith",
    email: "john.smith@city.gov",
    phone: "(555) 123-4567",
    role: "department head",
    status: "active",
    department: "Public Works",
    lastLogin: "2025-01-11",
    created: "2024-01-15",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    email: "sarah.johnson@city.gov",
    phone: "(555) 234-5678",
    role: "department head",
    status: "inactive",
    department: "Transportation",
    lastLogin: "2025-01-10",
    created: "2024-01-20",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  role: "citizen",
  status: "active",
  department: "-",
};

export default function Users() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({
    role: "all",
    status: "all",
    department: "all",
  });

  // modal + form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // null => add mode
  const [formUser, setFormUser] = useState(emptyForm);

  // dropdown menu state
  const [openMenu, setOpenMenu] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    setUsers(mockUsers);
  }, []);

  // close open dropdown when clicking outside it
  useEffect(() => {
    function onDocClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // derived stats
  const total = users.length;
  const active = users.filter((u) => u.status === "active").length;
  const admins = users.filter((u) => u.role === "admin").length;
  const deptHeads = users.filter((u) => u.role === "department head").length;
  const citizens = users.filter((u) => u.role === "citizen").length;

  // filtering
  const filteredUsers = users.filter((user) => {
    if (filters.role !== "all" && user.role !== filters.role) return false;
    if (filters.status !== "all" && user.status !== filters.status) return false;
    if (filters.department !== "all" && user.department !== filters.department)
      return false;
    return true;
  });

  // open add modal
  const openAddModal = () => {
    setEditingId(null);
    setFormUser(emptyForm);
    setIsModalOpen(true);
    setOpenMenu(null);
  };

  // open edit modal (prefill)
  const openEditModal = (user) => {
    setEditingId(user.id);
    setFormUser({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      role: user.role || "citizen",
      status: user.status || "active",
      department: user.department || "-",
    });
    setIsModalOpen(true);
    setOpenMenu(null);
  };

  // save (add or update)
  const handleSave = () => {
    if (editingId != null) {
      // update
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingId ? { ...u, ...formUser } : u
        )
      );
    } else {
      // add new (prepend)
      const newUser = {
        id: Date.now(),
        ...formUser,
        created: new Date().toISOString().split("T")[0],
        lastLogin: "-",
      };
      setUsers((prev) => [newUser, ...prev]);
    }

    // reset
    setIsModalOpen(false);
    setEditingId(null);
    setFormUser(emptyForm);
  };

  const handleDelete = (id) => {
    const ok = window.confirm("Delete this user? This cannot be undone.");
    if (!ok) {
      setOpenMenu(null);
      return;
    }
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setOpenMenu(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-gray-600">Manage system users and their access permissions</p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-black text-white px-4 py-2 rounded-lg shadow hover:bg-gray-800"
        >
          + Add User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {[
          { label: "Total Users", value: total },
          { label: "Active Users", value: active, color: "text-green-600" },
          { label: "Admins", value: admins, color: "text-red-600" },
          { label: "Dept. Heads", value: deptHeads, color: "text-purple-600" },
          { label: "Citizens", value: citizens, color: "text-blue-600" },
        ].map((s, i) => (
          <div key={i} className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-gray-600">{s.label}</h2>
            <p className={`text-2xl font-bold ${s.color || ""}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="font-semibold text-gray-700 mb-4">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            className="p-2 border rounded-lg"
            value={filters.role}
            onChange={(e) => setFilters({ ...filters, role: e.target.value })}
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="department head">Department Head</option>
            <option value="citizen">Citizen</option>
          </select>

          <select
            className="p-2 border rounded-lg"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <select
            className="p-2 border rounded-lg"
            value={filters.department}
            onChange={(e) => setFilters({ ...filters, department: e.target.value })}
          >
            <option value="all">All Departments</option>
            <option value="Public Works">Public Works</option>
            <option value="Transportation">Transportation</option>
            <option value="-">None</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-semibold text-gray-700 mb-4">Users ({filteredUsers.length})</h3>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3">User</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
              <th className="p-3">Department</th>
              <th className="p-3">Last Login</th>
              <th className="p-3">Created</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-t hover:bg-gray-50">
                <td className="p-3">
                  <div className="font-semibold flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-500" />
                    {user.name}
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <Phone className="w-4 h-4" />
                    {user.phone}
                  </div>
                </td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.role === "admin"
                        ? "bg-red-100 text-red-600"
                        : user.role === "department head"
                        ? "bg-purple-100 text-purple-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === "active"
                        ? "bg-green-100 text-green-600"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                <td className="p-3">{user.department}</td>
                <td className="p-3">{user.lastLogin}</td>
                <td className="p-3">{user.created}</td>

                {/* actions */}
                <td className="p-3 text-right relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // prevent global click handler from closing immediately
                      setOpenMenu(openMenu === user.id ? null : user.id);
                    }}
                    className="p-2 rounded hover:bg-gray-200"
                    aria-haspopup="true"
                    aria-expanded={openMenu === user.id}
                  >
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>

                  {openMenu === user.id && (
                    <div
                      ref={menuRef}
                      className="absolute right-0 mt-2 bg-white border rounded-lg shadow-lg w-36 z-50"
                    >
                      <button
                        onClick={() => openEditModal(user)}
                        className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                      >
                        <Pencil className="w-4 h-4 text-gray-600" /> Edit
                      </button>

                      <button
                        onClick={() => handleDelete(user.id)}
                        className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" /> Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
            <button
              onClick={() => {
                setIsModalOpen(false);
                setEditingId(null);
                setFormUser(emptyForm);
              }}
              className="absolute top-3 right-3 p-1 rounded hover:bg-gray-100"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>

            <h2 className="text-xl font-semibold mb-4">
              {editingId ? "Edit User" : "Add New User"}
            </h2>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                className="w-full p-2 border rounded"
                value={formUser.name}
                onChange={(e) => setFormUser({ ...formUser, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full p-2 border rounded"
                value={formUser.email}
                onChange={(e) => setFormUser({ ...formUser, email: e.target.value })}
              />
              <input
                type="text"
                placeholder="Phone"
                className="w-full p-2 border rounded"
                value={formUser.phone}
                onChange={(e) => setFormUser({ ...formUser, phone: e.target.value })}
              />
              <select
                className="w-full p-2 border rounded"
                value={formUser.role}
                onChange={(e) => setFormUser({ ...formUser, role: e.target.value })}
              >
                <option value="admin">Admin</option>
                <option value="department head">Department Head</option>
                <option value="citizen">Citizen</option>
              </select>
              <select
                className="w-full p-2 border rounded"
                value={formUser.status}
                onChange={(e) => setFormUser({ ...formUser, status: e.target.value })}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <input
                type="text"
                placeholder="Department"
                className="w-full p-2 border rounded"
                value={formUser.department}
                onChange={(e) => setFormUser({ ...formUser, department: e.target.value })}
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingId(null);
                  setFormUser(emptyForm);
                }}
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded bg-black text-white hover:bg-gray-800"
              >
                {editingId ? "Update User" : "Save User"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
