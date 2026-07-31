
import {
useQuery
} from "@tanstack/react-query";

import API from "@/lib/api";


export function useAgentDashboard(){


return useQuery({

queryKey:[
"agent-dashboard"
],


queryFn:async()=>{


const [
stats,
leads
]=await Promise.all([


API.get(
"/agent/leads/stats"
),


API.get(
"/agent/leads"
)


]);


return {

stats:stats.data,

leads:leads.data,

};

}


});


}
