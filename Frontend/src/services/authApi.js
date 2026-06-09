import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const authClient = axios.create({
  baseURL: API_URL,
});

export const signupUser = async (formData) => {
  const response = await authClient.post("/auth/signup", formData);
  return response.data;
};

export const loginUser = async (formData) => {
  const response = await authClient.post("/auth/login", formData);
  return response.data;
};

export const fetchProfile = async (token) => {
  const response = await authClient.get("/user/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
