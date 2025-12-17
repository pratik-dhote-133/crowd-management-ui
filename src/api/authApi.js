import axiosClient from "./axiosClient";

export const loginApi = async (email, password) => {
  const response = await axiosClient.post("/api/auth/login", {
    email,
    password,
  });

  return response.data;
};
