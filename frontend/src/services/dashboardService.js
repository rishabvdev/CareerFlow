import api from "./api.js";

export const getDashboardStats = async () => {
  const { data } = await api.get("/dashboard/stats");
  return data;
};

export const getAnalytics = async () => {
  const { data } = await api.get("/analytics");
  return data;
};
