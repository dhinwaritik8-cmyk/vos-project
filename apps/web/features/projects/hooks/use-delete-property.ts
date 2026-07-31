"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { api } from "@/lib/axios";


export function useDeleteProperty(
projectId:string
){

const queryClient =
useQueryClient();


return useMutation({

mutationFn: async(id:string)=>{

const {data}=await api.delete(
`/properties/${id}`
);

return data;

},


onSuccess(){

queryClient.invalidateQueries({

queryKey:[
"project-properties",
projectId
]

});

}


});


}