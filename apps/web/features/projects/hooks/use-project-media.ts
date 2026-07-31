"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";


export function useProjectMedia(
 id:string
){

 return useQuery({

  queryKey:[
   "project-media",
   id
  ],


  queryFn: async()=>{

   const {data}=await api.get(
    `/media/project/${id}`
   );

   return data;

  },


  enabled:
   !!id,

 });


}