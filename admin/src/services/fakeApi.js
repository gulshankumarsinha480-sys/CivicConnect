// src/services/fakeApi.js

export const fakeApi = {
  // Simulate login
  login: async ({ email, password }) => {
    await new Promise((res) => setTimeout(res, 500));

    if (email === "admin@example.com" && password === "password") {
      const user = { id: 1, name: "Admin User", role: "admin" };
      const token = "fake-jwt-token-123";
      return { user, token };
    } else {
      throw new Error("Invalid credentials");
    }
  },

  // Simulate logout
  logout: async () => {
    await new Promise((res) => setTimeout(res, 300));
    return true;
  },

  // Simulate fetching logged-in admin
  getAdmin: async () => {
    await new Promise((res) => setTimeout(res, 300));
    const token = localStorage.getItem("token");

    if (token) {
      return { id: 1, name: "Admin User", role: "admin" };
    }
    throw new Error("No token found");
  },

  // Simulate dashboard stats
  getDashboardStats: async () => {
    await new Promise((res) => setTimeout(res, 300));
    return {
      issues: 120,
      resolved: 95,
      pending: 25,
    };
  },

  // Simulate notifications
  getNotifications: async () => {
    await new Promise((res) => setTimeout(res, 200));
    return [
      { id: 1, message: "New issue reported", time: "2m ago" },
      { id: 2, message: "5 issues resolved", time: "1h ago" },
      { id: 3, message: "Department updated", time: "3h ago" },
    ];
  },
};
