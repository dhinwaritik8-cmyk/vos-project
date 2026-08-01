import api from "@/lib/api/client";

import { HomeResponse } from "@/features/website/hero/types";



export const WebsiteService = {
  async getHome(): Promise<HomeResponse> {
    
console.log("API_BASE =", process.env.NEXT_PUBLIC_API_URL);

const response = await api.get(

      `/settings/home`,
    );

    
console.log("HOME RESPONSE =", response.data);

return response.data;

  },
};