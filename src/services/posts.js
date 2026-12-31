import axiosInstance from "./interceptor";

export const getPosts = (params) => axiosInstance.get("/posts", { params });

export const getPostById = (postId) => axiosInstance.get(`/posts/${postId}`);

export const getPostsByUserId = (userId) =>
  axiosInstance.get(`/posts/userId/${userId}`);

export const deletePost = (postId) => axiosInstance.delete(`/posts/${postId}`);
