import axiosClient from "./axiosClient";

export const getFootfall = async () => {
  const res = await axiosClient.post("/api/analytics/footfall");
  return res.data;
};

export const getDwellTime = async () => {
  const res = await axiosClient.post("/api/analytics/dwell");
  return res.data;
};

export const getOccupancy = async () => {
  const res = await axiosClient.post("/api/analytics/occupancy");
  return res.data;
};
