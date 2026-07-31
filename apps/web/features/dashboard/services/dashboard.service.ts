import { api } from "@/lib/axios";

import {
  AdminDashboardResponse,
} from "../types/dashboard.types";


export const dashboardService = {


  async admin(): Promise<AdminDashboardResponse> {

    const { data } = await api.get(
      "/dashboard/admin"
    );


    return data;

  },


};