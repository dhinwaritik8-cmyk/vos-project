import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";


import {
  leadsApi,
} from "../api/leads.api";





export function useLeads(){


  return useQuery({

    queryKey:[
      "leads",
    ],


    queryFn:
      leadsApi.getAll,


  });


}







export function useMyLeads(){


  return useQuery({

    queryKey:[
      "my-leads",
    ],


    queryFn:
      leadsApi.getMyLeads,


  });


}







export function useLead(
  id:string,
){


  return useQuery({

    queryKey:[
      "lead",
      id,
    ],


    queryFn:()=> 
      leadsApi.getById(id),


    enabled:
      !!id,


  });


}







export function useUpdateLeadStatus(){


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


      leadsApi.updateStatus(
        id,
        status,
      ),




    onSuccess:(_, variables)=>{


      queryClient.invalidateQueries({
        queryKey:[
          "leads",
        ],
      });

      queryClient.invalidateQueries({
        queryKey:[
          "lead",
          variables,
        ],
      });


      queryClient.invalidateQueries({

        queryKey:[
          "lead",
          variables,
        ],

      });




    },


  });


}







export function useAssignLead(){


  const queryClient =
    useQueryClient();



  return useMutation({


    mutationFn:({

      id,

      agentId,

    }:{
      id:string;
      agentId:string;
    })=>


      leadsApi.assignLead(
        id,
        agentId,
      ),





    onSuccess:(_, variables)=>{


      queryClient.invalidateQueries({
        queryKey:[
          "leads",
        ],
      });

      queryClient.invalidateQueries({
        queryKey:[
          "lead",
          variables,
        ],
      });


      queryClient.invalidateQueries({

        queryKey:[
          "lead",
          variables,
        ],

      });




    },


  });


}







export function useDeleteLead(){


  const queryClient =
    useQueryClient();



  return useMutation({


    mutationFn:(
      id:string,
    )=>

      leadsApi.delete(
        id,
      ),





    onSuccess:(_, variables)=>{


      queryClient.invalidateQueries({
        queryKey:[
          "leads",
        ],
      });

      queryClient.invalidateQueries({
        queryKey:[
          "lead",
          variables,
        ],
      });


      queryClient.invalidateQueries({

        queryKey:[
          "lead",
          variables,
        ],

      });




    },


  });


}

export function useConvertBooking(){

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn:({
      id,
      data,
    }:{
      id:string;
      data:{
        userId:string;
        projectId:string;
        plotId:string;
        bookingAmount?:number;
      };
    })=>

      leadsApi.convertBooking(
        id,
        data,
      ),

    onSuccess:()=>{

      queryClient.invalidateQueries({
        queryKey:["leads"],
      });

    },

  });

}
