import {
  useQuery,
} from "@tanstack/react-query";


import api from "@/lib/axios";





const leadDashboardApi = {



  summary: async()=>{


    const res =
      await api.get(
        "/lead-dashboard/summary"
      );


    return res.data;


  },






  agentSummary: async()=>{


    const res =
      await api.get(
        "/lead-dashboard/agent"
      );


    return res.data;


  },






  agentSummaryById: async(
    id:string,
  )=>{


    const res =
      await api.get(
        `/lead-dashboard/agent/${id}`
      );


    return res.data;


  },



};







export function useLeadDashboard(){


  return useQuery({

    queryKey:[

      "lead-dashboard",

    ],


    queryFn:
      leadDashboardApi.summary,


  });


}








export function useAgentLeadDashboard(){


  return useQuery({

    queryKey:[

      "agent-lead-dashboard",

    ],


    queryFn:
      leadDashboardApi.agentSummary,


  });


}








export function useAgentLeadDashboardById(

  id:string,

){


  return useQuery({

    queryKey:[

      "agent-lead-dashboard",

      id,

    ],


    queryFn:()=>


      leadDashboardApi.agentSummaryById(

        id,

      ),



    enabled:

      !!id,


  });


}