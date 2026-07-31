import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getEnquiries,
  updateEnquiryStatus,
  convertEnquiryToLead,
} from "../api/enquiries.api";


export function useEnquiries(){

  return useQuery({

    queryKey:[
      "enquiries",
    ],

    queryFn:
      getEnquiries,

    staleTime:
      1000 * 60 * 5,

    refetchOnWindowFocus:false,

  });

}



export function useUpdateEnquiryStatus(){

  const queryClient =
    useQueryClient();


  return useMutation({

    mutationFn:
      ({
        id,
        status,
      }:{
        id:string;
        status:string;
      }) =>
        updateEnquiryStatus(
          id,
          status,
        ),


    onSuccess:()=>{

      queryClient.invalidateQueries({

        queryKey:[
          "enquiries",
        ],

      });

    },

  });

}


export function useConvertEnquiry(){

  const queryClient =
    useQueryClient();


  return useMutation({

    mutationFn:(id:string)=>
      convertEnquiryToLead(id),


    onSuccess:()=>{

      queryClient.invalidateQueries({

        queryKey:[
          "enquiries",
        ],

      });

    },

  });

}
