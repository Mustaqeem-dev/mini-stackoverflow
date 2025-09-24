// src/lib/store.js
import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  setAuth: (user, token) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("token", token); // persist token
    }
    set({ user, token });
  },
  clearAuth: () => {
    if (typeof window !== "undefined") localStorage.removeItem("token");
    set({ user: null, token: null });
  },
  restore: () => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) set({ token });
    }
  },
}));

export default useAuthStore;
