import React, { useState, useEffect } from "react";
import {
  Plus,
  MoreVertical,
  Mail,
  Phone,
  Building2,
  Edit,
  Trash,
} from "lucide-react";
import toast from "react-hot-toast";
import DepartmentModal from "../components/modals/DepartmentModal";

const initialDepartments = [
  {
    id: 1,
    name: "Public Works",
    head: "John Smith",
    email: "john.smith@city.gov",
    phone: "(555) 123-4567",
    activeIssues: 34,
    totalIssues: 156,
    created: "2024-01-15",
  },
  {
    id: 2,
    name: "Transportation",
    head: "Sarah Johnson",
    email: "sarah.johnson@city.gov",
    phone: "(555) 234-5678",
    activeIssues: 28,
    totalIssues: 132,
    created: "2024-01-20",
  },
];

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [menuOpenId, setMenuOpenId] = useState(null);

  // Add modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDept, setNewDept] = useState({
    name: "",
    head: "",
    email: "",
    phone: "",
  });
  const [addErrors, setAddErrors] = useState({});

  // Edit modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [editDept, setEditDept] = useState(null);
  const [editErrors, setEditErrors] = useState({});

  useEffect(() => {
    setDepartments(initialDepartments);
  }, []);

  const validate = (dept) => {
    const errors = {};
    if (!dept.name.trim()) errors.name = "Department name is required";
    if (!dept.head.trim()) errors.head = "Department head is required";
    if (!dept.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dept.email)) {
      errors.email = "Invalid email format";
    }
    if (!dept.phone.trim()) errors.phone = "Phone number is required";
    return errors;
  };

  const handleDelete = (id) => {
    setDepartments((prev) => prev.filter((d) => d.id !== id));
    setMenuOpenId(null);
    toast.success("Department deleted ✅");
  };

  const handleAddDepartment = () => {
    const errors = validate(newDept);
    setAddErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const newDepartment = {
      id: Date.now(),
      ...newDept,
      activeIssues: 0,
      totalIssues: 0,
      created: new Date().toISOString().split("T")[0],
    };

    setDepartments((prev) => [...prev, newDepartment]);
    setNewDept({ name: "", head: "", email: "", phone: "" });
    setAddErrors({});
    setShowAddModal(false);
    toast.success("Department added 🎉");
  };

  const handleEdit = (dept) => {
    setEditDept(dept);
    setEditErrors({});
    setShowEditModal(true);
    setMenuOpenId(null);
  };

  const handleUpdateDepartment = () => {
    const errors = validate(editDept);
    setEditErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setDepartments((prev) =>
      prev.map((d) => (d.id === editDept.id ? editDept : d))
    );
    setShowEditModal(false);
    setEditDept(null);
    toast.success("Department updated 🚀");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Department Management</h1>
          <p className="text-gray-600">
            Manage departments and their administrators
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center px-4 py-2 bg-black text-white rounded-lg shadow hover:bg-gray-800"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Department
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-gray-600">Total Departments</h2>
          <p className="text-2xl font-bold">{departments.length}</p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-gray-600">Total Active Issues</h2>
          <p className="text-2xl font-bold">
            {departments.reduce((sum, d) => sum + d.activeIssues, 0)}
          </p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-gray-600">Average Load</h2>
          <p className="text-2xl font-bold">
            {departments.length
              ? Math.round(
                  departments.reduce((sum, d) => sum + d.activeIssues, 0) /
                    departments.length
                )
              : 0}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3">Department</th>
              <th className="p-3">Head</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Active Issues</th>
              <th className="p-3">Total Issues</th>
              <th className="p-3">Created</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.id} className="border-t hover:bg-gray-50">
                <td className="p-3 flex items-center space-x-2 font-medium">
                  <Building2 className="w-4 h-4 text-gray-500" />
                  {dept.name}
                </td>
                <td className="p-3">{dept.head}</td>
                <td className="p-3 text-sm text-gray-700">
                  <div className="flex items-center space-x-1">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <a
                      href={`mailto:${dept.email}`}
                      className="hover:underline text-blue-600"
                    >
                      {dept.email}
                    </a>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span>{dept.phone}</span>
                  </div>
                </td>
                <td className="p-3">
                  <span className="px-3 py-1 rounded-full text-white text-sm font-medium bg-red-600">
                    {dept.activeIssues}
                  </span>
                </td>
                <td className="p-3">{dept.totalIssues}</td>
                <td className="p-3">{dept.created}</td>
                <td className="p-3 text-right relative">
                  <button
                    onClick={() =>
                      setMenuOpenId(menuOpenId === dept.id ? null : dept.id)
                    }
                    className="p-2 rounded hover:bg-gray-200"
                  >
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>

                  {menuOpenId === dept.id && (
                    <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg z-10">
                      <button
                        onClick={() => handleEdit(dept)}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-gray-100"
                      >
                        <Edit size={14} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(dept.id)}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-gray-100"
                      >
                        <Trash size={14} /> Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      <DepartmentModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        mode="add"
        formData={newDept}
        setFormData={setNewDept}
        errors={addErrors}
        onSubmit={handleAddDepartment}
      />

      {/* Edit Modal */}
      <DepartmentModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        mode="edit"
        formData={editDept || { name: "", head: "", email: "", phone: "" }}
        setFormData={setEditDept}
        errors={editErrors}
        onSubmit={handleUpdateDepartment}
      />
    </div>
  );
}
