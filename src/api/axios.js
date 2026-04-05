import axios from "axios";

const baseURL = process.env.REACT_APP_API_URL || "http://127.0.0.1:5000";

const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});


// Attach token if present
api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default api;
