import { get, post, del } from "@/lib/request";


export function getMedia(){

  return get<any[]>(
    "/media"
  );

}



export function uploadMedia(
  formData:FormData
){

  return post(
    "/media/upload",
    formData
  );

}



export function deleteMedia(
  id:string
){

  return del(
    `/media/${id}`
  );

}
