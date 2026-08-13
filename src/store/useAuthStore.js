import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      // Login Action
      login: (userData, tokenData) => {
        if (tokenData?.accessToken) localStorage.setItem("accessToken", tokenData.accessToken);
        if (tokenData?.refreshToken) localStorage.setItem("refreshToken", tokenData.refreshToken);

        set({
          user: userData,
          isAuthenticated: true,
        });
      },

      // Update access token when refreshed
      setAccessToken: (accessToken) => {
        if (accessToken) localStorage.setItem("accessToken", accessToken);
      },

      // Logout Action
      logout: () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        set({ 
          user: null, 
          isAuthenticated: false 
        });
      },
    }),
    {
      name: "Central-Access-System",
    }
  )
);