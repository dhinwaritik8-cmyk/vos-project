
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";


export function usePlots(layoutId?:string){

 return useQuery({

  queryKey:["plots",layoutId],

  enabled:!!layoutId,

  queryFn:async()=>{

   const {data}=await api.get(
    `/plots/layout/${layoutId}`
   );

   return data;

  }

 });

}
