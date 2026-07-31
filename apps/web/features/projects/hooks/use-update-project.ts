import { useMutation, useQueryClient } from "@tanstack/react-query";

import { projectService } from "../services/project.service";

import {
  CreateProjectPayload,
} from "../types/project.types";


export function useUpdateProject() {

  const queryClient = useQueryClient();


  return useMutation({

    mutationFn: ({
      id,
      data,
    }: {
      id:string;
      data:Partial<CreateProjectPayload>;
    }) =>
      projectService.update(
        id,
        data,
      ),


    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey:[
          "projects",
        ],
      });

    },

  });

}