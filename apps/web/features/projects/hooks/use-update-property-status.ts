"use client";

import {
useMutation,
useQueryClient,
} from "@tanstack/react-query";

import {api} from "@/lib/axios";


export function useUpdatePropertyStatus(
projectId:string
){

const queryClient =
useQueryClient();


return useMutation({

mutationFn: async({
id,
status,
}:{
id:string;
status:string;
})=>{


const {data}=await api.patch(
`/properties/${id}/status`,
{
status
}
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