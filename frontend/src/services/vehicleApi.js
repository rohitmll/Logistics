import axiosInstance from "./axioInstance";
import endpoints from "./endpoints";

export const addVehicle = async (data) => {
  try {
    const res = await axiosInstance.post(endpoints.vehicle.add, data);
    return res.data;
  } catch (err) {
    throw (
      err.response?.data || { message: err.message || "Failed to add vehicle" }
    );
  }
};

export const getAvailableVehicles = async (params) => {
  try {
    const res = await axiosInstance.get(endpoints.vehicle.available, {
      params,
    });
    return res.data;
  } catch (err) {
    throw (
      err.response?.data || {
        message: err.message || "Failed to fetch available vehicles",
      }
    );
  }
};
