import { useQuery } from "@tanstack/react-query";

import { dashboardService } from "../services/dashboard.service";



export function useAdminDashboard() {


  return useQuery({

    queryKey: [
      "admin-dashboard",
    ],


    queryFn:
      dashboardService.admin,


    staleTime:
      1000 * 60 * 5,


    refetchOnWindowFocus:
      false,

  });


}