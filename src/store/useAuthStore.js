import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      accessToken: null,
      refreshToken: null,

      // Login Action
      login: (userData, tokenData) => {

        if (tokenData?.accessToken) localStorage.setItem("accessToken", tokenData.accessToken);
        if (tokenData?.refreshToken) localStorage.setItem("refreshToken", tokenData.refreshToken);

        set({
          user: userData,
          isAuthenticated: true,
          // accessToken: tokenData?.accessToken || null,
          // refreshToken: tokenData?.refreshToken || null,
        });
      },

      setAccessToken: (accessToken) => {
        if (accessToken) localStorage.setItem("accessToken", accessToken);
      },

      logout: () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        set({ 
          user: null, 
          isAuthenticated: false,
          accessToken: null,
          refreshToken: null
        });
      },
    }),
    {
      name: "Central-Access-System",
    }
  )
);