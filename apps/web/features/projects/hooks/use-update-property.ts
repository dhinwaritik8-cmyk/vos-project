"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { api } from "@/lib/axios";


export function useUpdateProperty(
  projectId:string
){

const queryClient =
useQueryClient();


return useMutation({

mutationFn: async({
id,
payload,
}:{
id:string;
payload:any;
})=>{


const {data} =
await api.patch(
`/properties/${id}`,
payload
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