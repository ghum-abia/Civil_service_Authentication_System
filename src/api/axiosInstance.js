import axios from 'axios';
import { useAuthStore } from "../store/useAuthStore";

const axiosInstance = axios.create ({

  baseURL: import.meta.env.VITE_BASE_URL,

  headers: {
    "Content-Type" : "application/json"
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;

  if(token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config;
});

export default axiosInstance;