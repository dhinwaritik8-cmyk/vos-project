"use client";

import {
 useQuery,
 useMutation,
 useQueryClient,
} from "@tanstack/react-query";

import {
 getMedia,
 uploadMedia,
 deleteMedia,
} from "../api/media.api";



export function useMedia(){

 return useQuery({

  queryKey:["media"],

  queryFn:getMedia,

 });

}



export function useUploadMedia(){

 const qc = useQueryClient();


 return useMutation({

  mutationFn:uploadMedia,

  onSuccess(data){

    console.log("UPLOADED MEDIA:", data);

    qc.invalidateQueries({
      queryKey:["media"],
    });

  },

 });

}



export function useDeleteMedia(){

 const qc = useQueryClient();


 return useMutation({

  mutationFn:deleteMedia,

  onSuccess(data){

    console.log("UPLOADED MEDIA:", data);

    qc.invalidateQueries({
      queryKey:["media"],
    });

  },

 });

}
