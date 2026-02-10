import api from "./api";

export const authService = {
  register: async (username, email, password, passwordConfirm) => {
    const response = await api.post("/auth/register", {
      username,
      email,
      password,
      passwordConfirm,
    });
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });
    return response.data;
  },

  refreshToken: async (refreshToken) => {
    const response = await api.post("/auth/refresh", {
      refreshToken,
    });
    return response.data;
  },

  logout: async () => {
    return await api.post("/auth/logout");
  },
};
