import {
useQuery,
} from "@tanstack/react-query";

import api from "@/lib/axios";


export function useCustomerDashboard(){


return useQuery({

queryKey:[
"customer-dashboard"
],


queryFn:async()=>{


const res =
await api.get(
"/customer/dashboard"
);


return res.data;


}


});


}