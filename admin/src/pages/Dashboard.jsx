import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Clock, AlertTriangle, CheckCircle } from "lucide-react";

// Sample Data
const issuesByDept = [
  { dept: "Public Works", current: 36, resolved: 28 },
  { dept: "Transportation", current: 27, resolved: 19 },
  { dept: "Sanitation", current: 20, resolved: 15 },
  { dept: "Parks & Rec", current: 18, resolved: 14 },
  { dept: "Utilities", current: 15, resolved: 12 },
  { dept: "Housing", current: 12, resolved: 8 },
];

const issuesByStatus = [
  { name: "Open", value: 45, color: "#facc15" },
  { name: "In Progress", value: 67, color: "#3b82f6" },
  { name: "Resolved", value: 156, color: "#22c55e" },
  { name: "Closed", value: 89, color: "#6b7280" },
];

const recentIssues = [
  {
    id: "ISS-001",
    title: "Broken street light on Main St",
    department: "Public Works",
    status: "in-progress",
    priority: "medium",
    date: "2025-01-10",
    icon: <Clock className="text-blue-500" size={20} />,
  },
  {
    id: "ISS-002",
    title: "Pothole repair needed",
    department: "Transportation",
    status: "open",
    priority: "high",
    date: "2025-01-09",
    icon: <AlertTriangle className="text-red-500" size={20} />,
  },
  {
    id: "ISS-003",
    title: "Park bench vandalism",
    department: "Parks & Rec",
    status: "resolved",
    priority: "low",
    date: "2025-01-08",
    icon: <CheckCircle className="text-green-500" size={20} />,
  },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
        <p className="text-gray-600">
          Monitor civic issues and department performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="text-gray-500">Total Issues</h3>
          <p className="text-2xl font-bold">1247</p>
          <span className="text-green-500 text-sm">+12% from last month</span>
        </div>
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="text-gray-500">Active Issues</h3>
          <p className="text-2xl font-bold">89</p>
          <span className="text-red-500 text-sm">-8% from last week</span>
        </div>
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="text-gray-500">Resolved This Month</h3>
          <p className="text-2xl font-bold">156</p>
          <span className="text-green-500 text-sm">+23% from last month</span>
        </div>
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="text-gray-500">Departments</h3>
          <p className="text-2xl font-bold">12</p>
          <span className="text-gray-400 text-sm">Active departments</span>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="font-semibold mb-4">Issues by Department</h3>
          <p className="text-sm text-gray-500 mb-2">
            Current and resolved issues across departments
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={issuesByDept}>
              <XAxis dataKey="dept" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="current" fill="#3b82f6" name="Current Issues" />
              <Bar dataKey="resolved" fill="#22c55e" name="Resolved Issues" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="font-semibold mb-4">Issues by Status</h3>
          <p className="text-sm text-gray-500 mb-2">
            Distribution of current issue statuses
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={issuesByStatus}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={60}
              >
                {issuesByStatus.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div className="flex justify-around mt-4 text-sm">
            {issuesByStatus.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                {s.name}: {s.value}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Issues */}
      <div className="p-6 bg-white rounded-xl shadow">
        <h3 className="font-semibold text-lg">Recent Issues</h3>
        <p className="text-gray-500 text-sm mb-4">
          Latest reported issues requiring attention
        </p>

        <div className="space-y-4">
          {recentIssues.map((issue, idx) => (
            <div
              key={idx}
              className="p-4 border rounded-lg flex items-start justify-between"
            >
              {/* Left side */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold">{issue.id}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      issue.status === "open"
                        ? "bg-red-100 text-red-600"
                        : issue.status === "in-progress"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {issue.status}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      issue.priority === "high"
                        ? "bg-red-200 text-red-800"
                        : issue.priority === "medium"
                        ? "bg-yellow-200 text-yellow-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {issue.priority}
                  </span>
                </div>

                <p className="font-medium">{issue.title}</p>
                <p className="text-sm text-gray-500">
                  {issue.department} • Reported: {issue.date}
                </p>
              </div>

              {/* Right side icon */}
              <div>{issue.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
