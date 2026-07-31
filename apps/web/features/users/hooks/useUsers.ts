"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getUsers,
  createUser,
} from "../api/users.api";

import type { User } from "../types";

export function useUsers() {
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: () => getUsers(),
  });
}

export function useCreateUser(){

const queryClient = useQueryClient();


return useMutation({

mutationFn:(data:any)=>
  createUser(data),


onSuccess:()=>{

queryClient.invalidateQueries({
 queryKey:["users"],
});

}

});

}
