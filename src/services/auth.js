import axiosInstance from "./interceptor";

export const login = (credentials) =>
  axiosInstance.post("/auth/login", credentials);

export const signup = (userDetails) =>
  axiosInstance.post("/auth/signup", userDetails);
