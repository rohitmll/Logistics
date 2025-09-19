import axiosInstance from "./axioInstance";
import endpoints from "./endpoints";

export const register = async (data) => {
  try {
    const res = await axiosInstance.post(endpoints.auth.registration, data);
    return res.data;
  } catch (err) {
    throw (
      err.response?.data || { message: err.message || "Registration failed" }
    );
  }
};

export const login = async (data) => {
  try {
    const res = await axiosInstance.post(endpoints.auth.login, data);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: err.message || "Login failed" };
  }
};

export const logout = async () => {
  try {
    const res = await axiosInstance.post(endpoints.auth.logout);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: err.message || "Logout failed" };
  }
};

export const getCurrentUser = async () => {
  try {
    const res = await axiosInstance.get(endpoints.auth.authMe);
    return res.data;
  } catch (err) {
    throw (
      err.response?.data || {
        message: err.message || "Failed to fetch user info",
      }
    );
  }
};
