"use client";

import {
  useQuery,
} from "@tanstack/react-query";

import { api } from "@/lib/axios";


export function useProjectProperties(
  projectId:string
){

return useQuery({

queryKey:[
 "project-properties",
 projectId
],


queryFn:async()=>{

const {data}=await api.get(
 `/properties/project/${projectId}`
);

return data;

},


enabled:
!!projectId,

});


}