import axios from "axios";

const API = import.meta.env.VITE_BACKEND_URL;

export const loginAdmin = async (email, password) => {
  return axios.post(`${API}/api/login-admin`, { email, password });
};

export const loginConGoogle = () => {
  window.location.href = `${API}/auth/google`;
};
