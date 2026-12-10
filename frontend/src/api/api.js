
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URI;

// Axios instances
export const authApi = axios.create({
  baseURL: `${BASE_URL}/auth`,
  withCredentials: true,
  timeout: 10000,
});

export const productApi = axios.create({
  baseURL: `${BASE_URL}/products`,
  withCredentials: true,
  timeout: 10000,
});

export const cartApi = axios.create({
  baseURL: `${BASE_URL}/cart`,
  withCredentials: true,
  timeout: 10000,
});

export const favoriteApi = axios.create({
  baseURL: `${BASE_URL}/favorite`,
  withCredentials: true,
  timeout: 10000,
});

export const orderApi = axios.create({
  baseURL: `${BASE_URL}/orders`,
  withCredentials: true,
  timeout: 10000,
});

// Refresh token management
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve();
    }
  });

  failedQueue = [];
};

const addRefreshInterceptor = (axiosInstance) => {
  axiosInstance.interceptors.response.use(
    (response) => response,

    async (error) => {
      const originalRequest = error.config;

      if (
        error.response?.status !== 401 ||
        !originalRequest ||
        originalRequest._retry ||
        originalRequest.url?.includes("/refresh")
      ) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => axiosInstance(originalRequest));
      }

      isRefreshing = true;

      try {
        await authApi.post("/refresh");

        processQueue(null);

        return axiosInstance(originalRequest);

      } catch (refreshError) {
        processQueue(refreshError);

        return Promise.reject(refreshError);

      } finally {
        isRefreshing = false;
      }
    }
  );
};

// Apply interceptors
[
  authApi,
  productApi,
  cartApi,
  favoriteApi,
  orderApi,
].forEach(addRefreshInterceptor);
