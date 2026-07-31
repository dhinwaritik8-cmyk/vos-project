
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";

export function useCustomers(){

 return useQuery({
  queryKey:["customers"],

  queryFn:async()=>{

   const {data}=await api.get("/users");

   return data.filter(
    (u:any)=>u.role==="CUSTOMER"
   );

  }

 });

}
