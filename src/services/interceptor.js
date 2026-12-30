import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const userData = JSON.parse(localStorage.getItem("userData"));
  if (userData?.token) {
    config.headers.Authorization = `Bearer ${userData.token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const isAuthRequest = error.config?.url?.startsWith("/auth/");
    if ((status === 401 || status === 403) && !isAuthRequest) {
      localStorage.removeItem("userData");
      window.location.href = "/login";
    }
    error.message =
      error.response?.data?.message ||
      error.response?.message ||
      "Something went wrong";

    return Promise.reject(error);
  },
);

export default axiosInstance;
