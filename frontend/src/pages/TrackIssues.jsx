import React, { useState } from "react";
import { Search, MapPin, Calendar, User } from "lucide-react";

const issues = [
  {
    id: 1,
    title: "Large pothole on Main Street",
    category: "Roads & Infrastructure",
    status: "In Progress",
    description:
      "Dangerous pothole has formed near the intersection of Main St and Oak Ave. It's causing damage to vehicles.",
    image: "/images/pothole.jpg",
    location: "Main Street & Oak Ave",
    reporter: "Sarah Johnson",
    date: "Dec 5, 2024",
    priority: "High Priority",
  },
  {
    id: 2,
    title: "Streetlight not working",
    category: "Utilities",
    status: "Reported",
    description:
      "The streetlight at the corner of Pine Street has been flickering and now completely stopped working.",
    image: "/images/streetlight.jpg",
    location: "Pine Street & 2nd Ave",
    reporter: "Mike Chen",
    date: "Dec 7, 2024",
    priority: "Medium Priority",
  },
  {
    id: 3,
    title: "Graffiti in Central Park",
    category: "Parks & Recreation",
    status: "Under Review",
    description:
      "Someone has spray painted graffiti on the playground equipment in Central Park. Needs to be cleaned up.",
    image: "/images/graffiti.jpg",
    location: "Central Park - Playground Area",
    reporter: "Lisa Anderson",
    date: "Dec 6, 2024",
    priority: "Low Priority",
  },
  {
    id: 4,
    title: "Broken sidewalk causing trip hazard",
    category: "Roads & Infrastructure",
    status: "Resolved",
    description:
      "The sidewalk in front of 123 Elm Street has cracked and created an uneven surface causing trips.",
    image: "/images/sidewalk.jpg",
    location: "123 Elm Street",
    reporter: "David Wilson",
    date: "Dec 4, 2024",
    priority: "Medium Priority",
  },
];

const statusColors = {
  Reported: "bg-purple-100 text-purple-600",
  "In Progress": "bg-yellow-100 text-yellow-600",
  Resolved: "bg-green-100 text-green-600",
  "Under Review": "bg-orange-100 text-orange-600",
};

const priorityColors = {
  "High Priority": "bg-red-100 text-red-600",
  "Medium Priority": "bg-yellow-100 text-yellow-600",
  "Low Priority": "bg-green-100 text-green-600",
};

const TrackIssues = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Apply filters
  const filteredIssues = issues.filter((issue) => {
    const matchesSearch = issue.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || issue.status === statusFilter;

    const matchesCategory =
      categoryFilter === "All" || issue.category === categoryFilter;

    const matchesPriority =
      priorityFilter === "All" || issue.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  // Get unique categories & priorities for filter dropdowns
  const categories = ["All", ...new Set(issues.map((i) => i.category))];
  const priorities = ["All", ...new Set(issues.map((i) => i.priority))];

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Civic Issue Tracker</h1>
          <p className="text-gray-600">
            Report and track community issues in your neighborhood
          </p>
        </div>
        <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
          + Report New Issue
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600">Total Issues</p>
          <h3 className="text-2xl font-bold">{issues.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600">Reported</p>
          <h3 className="text-2xl font-bold">
            {issues.filter((i) => i.status === "Reported").length}
          </h3>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600">Active</p>
          <h3 className="text-2xl font-bold">
            {issues.filter((i) => i.status === "In Progress").length}
          </h3>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600">Resolved</p>
          <h3 className="text-2xl font-bold">
            {issues.filter((i) => i.status === "Resolved").length}
          </h3>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex items-center bg-white px-4 py-2 rounded-lg shadow w-full max-w-md">
          <Search className="w-5 h-5 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search issues..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 outline-none"
          />
        </div>
        <select
          className="bg-white px-3 py-2 rounded shadow"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Reported">Reported</option>
          <option value="In Progress">In Progress</option>
          <option value="Under Review">Under Review</option>
          <option value="Resolved">Resolved</option>
        </select>
        <select
          className="bg-white px-3 py-2 rounded shadow"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          className="bg-white px-3 py-2 rounded shadow"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          {priorities.map((prio, idx) => (
            <option key={idx} value={prio}>
              {prio}
            </option>
          ))}
        </select>
      </div>

      {/* Issue Cards */}
      {filteredIssues.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIssues.map((issue) => (
            <div
              key={issue.id}
              className="bg-white rounded-lg shadow p-4 flex flex-col"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg">{issue.title}</h3>
                  <p className="text-sm text-gray-500">{issue.category}</p>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    statusColors[issue.status]
                  }`}
                >
                  {issue.status}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-3">{issue.description}</p>

              {issue.image && (
                <img
                  src={issue.image}
                  alt={issue.title}
                  className="rounded-lg mb-3 h-32 w-full object-cover"
                />
              )}

              <div className="flex items-center text-sm text-gray-500 mb-2">
                <MapPin className="w-4 h-4 mr-1" /> {issue.location}
              </div>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <User className="w-4 h-4 mr-1" /> {issue.reporter}
                <Calendar className="w-4 h-4 ml-3 mr-1" /> {issue.date}
              </div>

              <span
                className={`px-2 py-1 rounded text-xs font-medium self-start ${
                  priorityColors[issue.priority]
                }`}
              >
                {issue.priority}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 mt-6">No issues found.</p>
      )}
    </section>
  );
};

export default TrackIssues;
