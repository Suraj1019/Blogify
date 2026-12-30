import axiosInstance from "./interceptor";

export const getPostsByUserId = (userId) =>
  axiosInstance.get(`/posts/userId/${userId}`);
