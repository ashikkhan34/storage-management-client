import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: process.env.PUBLIC_API_URL || "http://localhost:4000/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // যদি cookie/token use করো
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Example: token attach করা (localStorage / cookies)
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("accessToken")
        : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    // Global error handle
    if (error.response?.status === 401) {
      console.error("Unauthorized! Redirect to login");
      // চাইলে redirect করতে পারো
      // window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);

// Custom hook (optional wrapper)
const useAxios = () => {
  return axiosInstance;
};

export default useAxios;
