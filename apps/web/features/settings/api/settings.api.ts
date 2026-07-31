import { get, put } from "@/lib/request";


export function getSettings(){

 return get<any>(
  "/settings"
 );

}


export function updateSettings(
 data:any
){

 return put<any>(
  "/settings",
  data
 );

}
