import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import { useEffect } from "react";
import { BASE_URL } from "./apiPaths";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
});

export const useAxiosWithAuth = () => {
  const { getToken } = useAuth();

  useEffect(() => {
    // request interceptor
    const requestInterceptor = axiosInstance.interceptors.request.use(
      async (config) => {
        const token = await getToken({ template: "default" });
        if (token) {
          config.headers.token = token; // 👈 backend ต้องการชื่อ "token"
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // response interceptor
    const responseInterceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          if (error.response.status === 401) {
            window.location.href = "/login";
          } else if (error.response.status === 500) {
            console.log("Server Error. Please try again later.");
          }
        } else if (error.code === "ECONNABORTED") {
          console.log("Request timeout. Please try again.");
        }
        return Promise.reject(error);
      }
    );

    // cleanup กัน add interceptor ซ้ำ
    return () => {
      axiosInstance.interceptors.request.eject(requestInterceptor);
      axiosInstance.interceptors.response.eject(responseInterceptor);
    };
  }, [getToken]);

  return axiosInstance; // ✅ ต้อง return กลับมาใช้
};
