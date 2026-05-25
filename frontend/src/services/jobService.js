import api from "./api.js";

export const getJobs = async (params) => {
  const { data } = await api.get("/jobs", { params });
  return data.jobs;
};

export const createJob = async (payload) => {
  const { data } = await api.post("/jobs", payload);
  return data.job;
};

export const updateJob = async (id, payload) => {
  const { data } = await api.put(`/jobs/${id}`, payload);
  return data.job;
};

export const deleteJob = async (id) => {
  const { data } = await api.delete(`/jobs/${id}`);
  return data;
};
