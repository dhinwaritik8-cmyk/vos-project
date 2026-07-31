"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { api } from "@/lib/axios";


export function useCreateProperty(
  projectId:string
){


  const queryClient =
    useQueryClient();



  return useMutation({


    mutationFn: async(payload:any)=>{


      const {data} =
        await api.post(
          "/properties",
          payload
        );


      return data;


    },



    onSuccess:()=>{


      queryClient.invalidateQueries({

        queryKey:[
          "project-properties",
          projectId,
        ]

      });


      queryClient.invalidateQueries({

        queryKey:[
          "project",
          projectId,
        ]

      });


    },


  });


}
