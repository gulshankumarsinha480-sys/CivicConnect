import React, { useState } from "react";

export default function Notifications() {
  const [activeTab, setActiveTab] = useState("notifications");
  const [openModal, setOpenModal] = useState(false);

  const [newNotification, setNewNotification] = useState({
    title: "",
    description: "",
    type: "info",
    recipients: "all",
    status: "draft",
    date: "-",
  });

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "System Maintenance Scheduled",
      description:
        "The system will be down on January 15th from 2:00 AM to 4:00 AM.",
      author: "Admin User",
      type: "warning",
      recipients: "all",
      recipientsCount: "67 users",
      status: "sent",
      readRate: "45/67",
      readPercent: 67,
      date: "2025-01-10",
      created: "2025-01-10",
    },
  ]);

  const stats = {
    total: notifications.length,
    sent: notifications.filter((n) => n.status === "sent").length,
    drafts: notifications.filter((n) => n.status === "draft").length,
  };

  const handleSave = () => {
    setNotifications([
      ...notifications,
      {
        id: notifications.length + 1,
        ...newNotification,
        date: new Date().toISOString().split("T")[0],
      },
    ]);
    // Reset form after save
    setNewNotification({
      title: "",
      description: "",
      type: "info",
      recipients: "all",
      status: "draft",
      date: "-",
    });
    setOpenModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Notification Center</h1>
          <p className="text-gray-500">Manage system notifications</p>
        </div>
        <button
          type="button"
          className="px-4 py-2 bg-black text-white rounded"
          onClick={() => setOpenModal(true)}
        >
          + Create Notification
        </button>
      </div>

      {/* Tabs */}
      <div>
        <div className="flex space-x-4 border-b">
          <button
            type="button"
            className={`pb-2 ${
              activeTab === "notifications"
                ? "border-b-2 border-black font-medium"
                : "text-gray-500"
            }`}
            onClick={() => setActiveTab("notifications")}
          >
            Notifications
          </button>
          <button
            type="button"
            className={`pb-2 ${
              activeTab === "settings"
                ? "border-b-2 border-black font-medium"
                : "text-gray-500"
            }`}
            onClick={() => setActiveTab("settings")}
          >
            Settings
          </button>
        </div>

        {/* Notifications Tab */}
        {activeTab === "notifications" && (
          <div className="space-y-4 mt-4">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 border rounded">
                <p className="text-gray-500">Total</p>
                <p className="text-xl font-bold">{stats.total}</p>
              </div>
              <div className="p-4 border rounded">
                <p className="text-gray-500">Sent</p>
                <p className="text-xl font-bold text-green-600">
                  {stats.sent}
                </p>
              </div>
              <div className="p-4 border rounded">
                <p className="text-gray-500">Drafts</p>
                <p className="text-xl font-bold">{stats.drafts}</p>
              </div>
            </div>

            {/* Notification List */}
            <div className="p-4 border rounded">
              <h2 className="text-lg font-semibold mb-4">Notifications</h2>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-sm text-left">
                    <th className="p-2">Notification</th>
                    <th className="p-2">Type</th>
                    <th className="p-2">Status</th>
                    <th className="p-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {notifications.map((n) => (
                    <tr
                      key={n.id}
                      className="border-t text-sm hover:bg-gray-50"
                    >
                      <td className="p-2">
                        <p className="font-medium">{n.title}</p>
                        <p className="text-gray-500 text-xs">
                          {n.description}
                        </p>
                      </td>
                      <td className="p-2">{n.type}</td>
                      <td className="p-2">{n.status}</td>
                      <td className="p-2">{n.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="p-4 border rounded mt-4">
            <h2 className="text-lg font-semibold mb-4">
              Notification Settings
            </h2>
            <p className="text-gray-500">
              (Add email, SMS, or push notification settings here later.)
            </p>
          </div>
        )}
      </div>

      {/* Modal (simplified version) */}
      {openModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-semibold mb-4">Create Notification</h2>
            <input
              type="text"
              placeholder="Title"
              className="w-full border p-2 mb-2 rounded"
              value={newNotification.title}
              onChange={(e) =>
                setNewNotification({ ...newNotification, title: e.target.value })
              }
            />
            <textarea
              placeholder="Description"
              className="w-full border p-2 mb-2 rounded"
              value={newNotification.description}
              onChange={(e) =>
                setNewNotification({
                  ...newNotification,
                  description: e.target.value,
                })
              }
            />
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                className="px-4 py-2 border rounded"
                onClick={() => setOpenModal(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-2 bg-green-600 text-white rounded"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
