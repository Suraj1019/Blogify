import axiosInstance from "./interceptor";

export const getPosts = (params) => axiosInstance.get("/posts", { params });

export const getPostById = (postId) => axiosInstance.get(`/posts/${postId}`);

export const getPostsByUserId = (userId) =>
  axiosInstance.get(`/posts/userId/${userId}`);

export const deletePost = (postId) => axiosInstance.delete(`/posts/${postId}`);

export const addComment = (data) => axiosInstance.put("/posts/comment", data);

export const addReply = (data) => axiosInstance.put("/posts/reply", data);

export const deleteComment = (data) =>
  axiosInstance.put("/posts/delete/comment", data);

export const createPost = (post) => axiosInstance.post("/posts", post);

export const updatePost = (post) => axiosInstance.put("/posts", post);

export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append("file", file);
  return axiosInstance.post("/upload", formData);
};
