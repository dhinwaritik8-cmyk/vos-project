import api from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";

export const SettingsService = {
  async getPublic() {
    const { data } = await api.get(API_ENDPOINTS.SETTINGS.PUBLIC);
    return data;
  },

  async get() {
    const { data } = await api.get(API_ENDPOINTS.SETTINGS.GET);
    return data;
  },

  async update(payload: any) {
    const { data } = await api.put(
      API_ENDPOINTS.SETTINGS.UPDATE,
      payload
    );

    return data;
  },
};