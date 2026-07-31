import {
  useQuery,
} from "@tanstack/react-query";


import api from "@/lib/axios";





export function useAgents(){


  return useQuery({


    queryKey:[

      "agents",

    ],




    queryFn:async()=>{


      const res =

      await api.get(
        "/users/agents"
      );



      return res.data;


    },



  });


}