import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const fetchReports = async () => {
  const res = await axios.get(`${API_URL}/reports`);
  return res.data;
};

export const createReport = async (report) => {
  const res = await axios.post(`${API_URL}/reports`, report);
  return res.data;
};

export const loginUser = async (credentials) => {
  const res = await axios.post(`${API_URL}/auth/login`, credentials);
  return res.data;
};

export const signupUser = async (data) => {
  const res = await axios.post(`${API_URL}/auth/signup`, data);
  return res.data;
};
