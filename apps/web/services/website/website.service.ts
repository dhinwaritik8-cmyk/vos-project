import api from "@/lib/api/client";

import { HomeResponse } from "@/features/website/hero/types";



export const WebsiteService = {
  async getHome(): Promise<HomeResponse> {
    const { data } = await api.get(
      `/settings/home`,
    );

    return data;
  },
};