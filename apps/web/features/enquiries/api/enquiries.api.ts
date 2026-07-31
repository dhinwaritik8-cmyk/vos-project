import {
  get,
  patch,
} from "@/lib/request";

import type {
  Enquiry,
} from "../types/enquiry.types";


export function getEnquiries(){

  return get<Enquiry[]>(
    "/enquiries"
  );

}



export function updateEnquiryStatus(
  id:string,
  status:string,
){

  return patch<Enquiry>(
    `/enquiries/${id}/status`,
    {
      status,
    }
  );

}


export function convertEnquiryToLead(
  id:string,
){

  return patch(
    `/enquiries/${id}/convert`,
    {}
  );

}
