import instance from "./instance";

// Get all broadcasts
export const getBroadcasts = async () => {
  const res = await instance.get("/broadcasts");
  return res.data;
};

// Create a new broadcast
export const createBroadcast = async (data) => {
  const res = await instance.post("/broadcasts", data);
  return res.data;
};

// Get report of a specific broadcast
export const getBroadcastReport = async (id) => {
  const res = await instance.get(`/broadcasts/${id}/report`);
  return res.data;
};
