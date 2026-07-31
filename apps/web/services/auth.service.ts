import axios from "axios";
import { api } from "@/lib/axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const authService = {
  async login(data: {
    email: string;
    password: string;
  }) {
    const res = await api.post("/auth/login", data);
    return res.data;
  },



  async register(data: {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
    password: string;
  }) {
    const res = await api.post("/auth/register", data);
    return res.data;
  },

  async refresh(refreshToken: string) {
    // IMPORTANT: use axios, NOT api
    const res = await axios.post(
      `${BASE_URL}/auth/refresh`,
      {
        refreshToken,
      },
    );

    return res.data;
  },

  async me(accessToken?: string) {
    const res = await api.get("/auth/me", {
      headers: accessToken
        ? {
            Authorization: `Bearer ${accessToken}`,
          }
        : undefined,
    });

    return res.data;
  },

  async logout(refreshToken: string) {
    const res = await api.post("/auth/logout", {
      refreshToken,
    });

    return res.data;
  },
};

export default authService;