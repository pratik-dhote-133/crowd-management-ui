import axiosClient from "./axiosClient";

export const getEntries = async (page = 1, limit = 10) => {
  const res = await axiosClient.post("/api/analytics/entries", {
    page,
    limit,
  });

  return res.data;
};
