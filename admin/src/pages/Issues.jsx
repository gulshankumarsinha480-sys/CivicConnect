import React, { useEffect, useState } from "react";
import {
  MoreVertical,
  Calendar,
  MapPin,
  AlertTriangle,
} from "lucide-react";

const mockIssues = [
  {
    id: "ISS-001",
    title: "Broken street light on Main Street",
    department: "Infrastructure",
    status: "open",
    priority: "high",
    assignedTo: null,
    location: "Main St & 1st Ave",
    reportedDate: "2025-01-10",
    reportedBy: "Jane Doe",
  },
  {
    id: "ISS-002",
    title: "Pothole on Elm Street needs repair",
    department: "Road Maintenance",
    status: "in-progress",
    priority: "medium",
    assignedTo: "Sarah Johnson",
    location: "Elm Street, block 200",
    reportedDate: "2025-01-09",
    reportedBy: "Mike Johnson",
  },
  {
    id: "ISS-003",
    title: "Park bench vandalism in Central Park",
    department: "Vandalism",
    status: "resolved",
    priority: "low",
    assignedTo: "Mike Davis",
    location: "Central Park",
    reportedDate: "2025-01-08",
    reportedBy: "Parks Volunteer",
  },
  {
    id: "ISS-004",
    title: "Overflowing trash bins on Oak Avenue",
    department: "Sanitation",
    status: "open",
    priority: "urgent",
    assignedTo: null,
    location: "Oak Avenue",
    reportedDate: "2025-01-11",
    reportedBy: "Local Resident",
  },
  {
    id: "ISS-005",
    title: "Water main leak on Pine Street",
    department: "Utilities",
    status: "in-progress",
    priority: "urgent",
    assignedTo: "Robert Brown",
    location: "Pine Street, block 100",
    reportedDate: "2025-01-12",
    reportedBy: "Emergency Services",
  },
];

// ✅ Mock staff members
const staffMembers = [
  "Sarah Johnson",
  "Mike Davis",
  "Robert Brown",
  "Lisa Wilson",
  "John Smith",
];

// ✅ Badge styles
const statusClasses = {
  open: "bg-red-100 text-red-600",
  "in-progress": "bg-purple-100 text-purple-600",
  resolved: "bg-green-100 text-green-600",
};

const priorityClasses = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-yellow-100 text-yellow-600",
  high: "bg-orange-100 text-orange-600",
  urgent: "bg-red-100 text-red-700",
};

const assigneeClasses = {
  unassigned: "bg-gray-100 text-gray-500",
  assigned: "bg-blue-100 text-blue-600",
};

export default function Issues() {
  const [issues, setIssues] = useState([]);
  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    department: "all",
    assignedTo: "all",
  });

  useEffect(() => {
    setIssues(mockIssues);
  }, []);

  // ✅ Update status
  const handleStatusChange = (id, newStatus) => {
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === id ? { ...issue, status: newStatus } : issue
      )
    );
  };

  // ✅ Update priority
  const handlePriorityChange = (id, newPriority) => {
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === id ? { ...issue, priority: newPriority } : issue
      )
    );
  };

  // ✅ Update assignment
  const handleAssignChange = (id, newAssignee) => {
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === id ? { ...issue, assignedTo: newAssignee } : issue
      )
    );
  };

  // ✅ Filtering logic
  const filteredIssues = issues.filter((issue) => {
    if (filters.status !== "all" && issue.status !== filters.status) return false;
    if (filters.priority !== "all" && issue.priority !== filters.priority) return false;
    if (filters.department !== "all" && issue.department !== filters.department)
      return false;
    if (filters.assignedTo !== "all") {
      if (filters.assignedTo === "unassigned" && issue.assignedTo) return false;
      if (filters.assignedTo !== "unassigned" && issue.assignedTo !== filters.assignedTo)
        return false;
    }
    return true;
  });

  // Stats
  const total = issues.length;
  const open = issues.filter((i) => i.status === "open").length;
  const inProgress = issues.filter((i) => i.status === "in-progress").length;
  const resolved = issues.filter((i) => i.status === "resolved").length;
  const urgent = issues.filter((i) => i.priority === "urgent").length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Issue Management</h1>
        <p className="text-gray-600">
          View, assign, and track civic issues across departments
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-gray-600">Total Issues</h2>
          <p className="text-2xl font-bold">{total}</p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-gray-600">Open</h2>
          <p className="text-2xl font-bold text-red-600">{open}</p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-gray-600">In Progress</h2>
          <p className="text-2xl font-bold text-purple-600">{inProgress}</p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-gray-600">Resolved</h2>
          <p className="text-2xl font-bold text-green-600">{resolved}</p>
        </div>
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-gray-600">Urgent</h2>
          <p className="text-2xl font-bold text-red-700">{urgent}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="flex items-center gap-2 font-semibold text-gray-700 mb-4">
          <AlertTriangle className="w-5 h-5" /> Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Status */}
          <select
            className={`px-3 py-2 rounded-full text-sm font-medium border-0 focus:ring-0 ${
              filters.status === "all"
                ? "bg-gray-100 text-gray-600"
                : statusClasses[filters.status]
            }`}
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>

          {/* Priority */}
          <select
            className={`px-3 py-2 rounded-full text-sm font-medium border-0 focus:ring-0 ${
              filters.priority === "all"
                ? "bg-gray-100 text-gray-600"
                : priorityClasses[filters.priority]
            }`}
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>

          {/* Department */}
          <select
            className={`px-3 py-2 rounded-full text-sm font-medium border-0 focus:ring-0 ${
              filters.department === "all"
                ? "bg-gray-100 text-gray-600"
                : "bg-blue-100 text-blue-600"
            }`}
            value={filters.department}
            onChange={(e) =>
              setFilters({ ...filters, department: e.target.value })
            }
          >
            <option value="all">All Departments</option>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Road Maintenance">Road Maintenance</option>
            <option value="Parks & Recreation">Parks & Recreation</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Utilities">Utilities</option>
          </select>

          {/* Assigned To */}
          <select
            className={`px-3 py-2 rounded-full text-sm font-medium border-0 focus:ring-0 ${
              filters.assignedTo === "all"
                ? "bg-gray-100 text-gray-600"
                : filters.assignedTo === "unassigned"
                ? assigneeClasses.unassigned
                : assigneeClasses.assigned
            }`}
            value={filters.assignedTo}
            onChange={(e) =>
              setFilters({ ...filters, assignedTo: e.target.value })
            }
          >
            <option value="all">All Staff</option>
            <option value="unassigned">Unassigned</option>
            {staffMembers.map((staff) => (
              <option key={staff} value={staff}>
                {staff}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Issues Table */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-semibold text-gray-700 mb-4">
          Issues ({filteredIssues.length})
        </h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3">Issue</th>
              <th className="p-3">Status</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Assigned To</th>
              <th className="p-3">Location</th>
              <th className="p-3">Reported</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {filteredIssues.map((issue) => (
              <tr key={issue.id} className="border-t hover:bg-gray-50">
                {/* Issue Info */}
                <td className="p-3">
                  <div className="font-semibold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-gray-500" />
                    {issue.id}
                  </div>
                  <div className="text-gray-700">{issue.title}</div>
                  <div className="text-sm text-gray-500">{issue.department}</div>
                </td>

                {/* Status */}
                <td className="p-3">
                  <select
                    value={issue.status}
                    onChange={(e) =>
                      handleStatusChange(issue.id, e.target.value)
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium border-0 ${
                      statusClasses[issue.status]
                    }`}
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </td>

                {/* Priority */}
                <td className="p-3">
                  <select
                    value={issue.priority}
                    onChange={(e) =>
                      handlePriorityChange(issue.id, e.target.value)
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium border-0 ${
                      priorityClasses[issue.priority]
                    }`}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </td>

                {/* Assigned To */}
                <td className="p-3">
                  <select
                    value={issue.assignedTo || ""}
                    onChange={(e) =>
                      handleAssignChange(issue.id, e.target.value || null)
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium border-0 ${
                      issue.assignedTo
                        ? assigneeClasses.assigned
                        : assigneeClasses.unassigned
                    }`}
                  >
                    <option value="">Unassigned</option>
                    {staffMembers.map((staff) => (
                      <option key={staff} value={staff}>
                        {staff}
                      </option>
                    ))}
                  </select>
                </td>

                {/* Location */}
                <td className="p-3 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  {issue.location}
                </td>

                {/* Reported */}
                <td className="p-3 text-sm text-gray-700">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    {issue.reportedDate}
                  </div>
                  <div className="text-gray-500">by {issue.reportedBy}</div>
                </td>

                {/* Actions */}
                <td className="p-3 text-right">
                  <button className="p-2 rounded hover:bg-gray-200">
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>
                </td>
              </tr>
            ))}

            {filteredIssues.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  className="p-4 text-center text-gray-500 italic"
                >
                  No issues found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
