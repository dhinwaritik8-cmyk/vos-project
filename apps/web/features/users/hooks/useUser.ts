"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import {
 getUser,
 updateUser,
 updateUserStatus,
 deleteUser,
} from "../api/users.api";

export function useUser(id: string) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => getUser(id),
    enabled: !!id,
  });
}

export function useUpdateUser(){

const qc = useQueryClient();

return useMutation({

mutationFn:({
 id,
 data,
}:{
 id:string;
 data:any;
})=>
 updateUser(id,data),

onSuccess:(_,vars)=>{

qc.invalidateQueries({
 queryKey:["user",vars.id],
});

qc.invalidateQueries({
 queryKey:["users"],
});

}

});

}



export function useUpdateUserStatus(){

const qc = useQueryClient();

return useMutation({

mutationFn:({
 id,
 status,
}:{
 id:string;
 status:string;
})=>
 updateUserStatus(id,{status}),

onSuccess:()=>{

qc.invalidateQueries({
 queryKey:["users"],
});

}

});

}



export function useDeleteUser(){

const qc = useQueryClient();

return useMutation({

mutationFn:(id:string)=>
 deleteUser(id),

onSuccess:()=>{

qc.invalidateQueries({
 queryKey:["users"],
});

}

});

}

