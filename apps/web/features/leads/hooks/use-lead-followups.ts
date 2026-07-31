import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";


import api from "@/lib/axios";





const followupsApi = {


  create: async({

    leadId,

    followUpDate,

    note,

  }:{
    leadId:string;
    followUpDate:string;
    note?:string;
  })=>{


    const res =
      await api.post(

        `/lead-followups/${leadId}`,

        {
          followUpDate,

          note,

        }

      );


    return res.data;


  },






  getByLead: async(

    leadId:string,

  )=>{


    const res =
      await api.get(

        `/lead-followups/${leadId}`

      );


    return res.data;


  },






  updateStatus: async(

    id:string,

    status:string,

  )=>{


    const res =
      await api.patch(

        `/lead-followups/${id}/status`,

        {
          status,
        }

      );


    return res.data;


  },



};








export function useLeadFollowUps(

  leadId:string,

){


  return useQuery({

    queryKey:[

      "lead-followups",

      leadId,

    ],


    queryFn:()=>


      followupsApi.getByLead(

        leadId,

      ),



    enabled:

      !!leadId,


  });


}








export function useCreateFollowUp(){


  const queryClient =
    useQueryClient();




  return useMutation({



    mutationFn:

      followupsApi.create,




    onSuccess:(
      data,
    )=>{


      queryClient.invalidateQueries({

        queryKey:[

          "lead-followups",

          data.leadId,

        ],

      });


    },



  });


}








export function useUpdateFollowUpStatus(){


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

      followupsApi.updateStatus(

        id,

        status,

      ),




    onSuccess:()=>{


      queryClient.invalidateQueries({

        queryKey:[

          "lead-followups",

        ],

      });


    },



  });


}