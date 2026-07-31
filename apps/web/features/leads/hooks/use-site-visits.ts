import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";


import {
  siteVisitsApi,
} from "../api/site-visits.api";




export function useSiteVisits(
  leadId:string,
){


  return useQuery({

    queryKey:[
      "site-visits",
      leadId,
    ],


    queryFn:()=>


      siteVisitsApi.getByLead(
        leadId
      ),


    enabled:
      !!leadId,


  });


}






export function useCreateSiteVisit(){


const queryClient =
useQueryClient();



return useMutation({


mutationFn:
siteVisitsApi.create,



onSuccess:(
data,
variables
)=>{


queryClient.invalidateQueries({

queryKey:[
"site-visits",
variables.leadId,
],

});


},


});


}







export function useUpdateSiteVisitStatus(){


const queryClient =
useQueryClient();



return useMutation({


mutationFn:({
id,
status,
}:{
id:string;
status:string;
})=>

siteVisitsApi.updateStatus(
id,
status
),



onSuccess:()=>{


queryClient.invalidateQueries({

queryKey:[
"site-visits",
],

});


},


});


}