import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://hiring-dev.internal.kloudspot.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach token (after login)
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
