import axiosInstance from "./axioInstance";
import endpoints from "./endpoints";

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

export const createBooking = async (data) => {
  try {
    const res = await axiosInstance.post(endpoints.booking.create, data);
    return res.data;
  } catch (err) {
    throw (
      err.response?.data || {
        message: err.message || "Failed to create booking",
      }
    );
  }
};
