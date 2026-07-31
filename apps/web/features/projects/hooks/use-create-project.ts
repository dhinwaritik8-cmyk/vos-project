"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import {
  projectService,
} from "../services/project.service";


export function useCreateProject() {


  const queryClient =
    useQueryClient();



  return useMutation({


    mutationFn:
      projectService.create,



    onSuccess(data) {


      toast.success(
        "Project created successfully"
      );


      queryClient.invalidateQueries({
        queryKey:["projects"],
      });


      // force immediate refresh
      queryClient.refetchQueries({
        queryKey:["projects"],
      });


    },



    onError(error:any){


      console.error(
        "Create project error",
        error
      );


      toast.error(
        error?.response?.data?.message ||
        "Failed to create project"
      );


    },


  });


}