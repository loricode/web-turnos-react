import { useAuthStore } from "../presentation/store/auth/useAuthStore";

const authStore = useAuthStore.getState;

export const httpClientBaseConfig = {
  getToken: () => authStore().token,

  onUnauthorized: () => {
    authStore().logout();

    if (window.location.pathname !== "/login") {
      window.location.href = "/login";
    }
  },
};