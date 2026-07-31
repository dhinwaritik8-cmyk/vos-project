export type EnquiryStatus =
  | "NEW"
  | "CONTACTED"
  | "CONVERTED"
  | "CLOSED";


export interface Enquiry {

  id:string;

  name:string;

  mobile:string;

  email?:string;

  message?:string;

  source:string;

  projectId?:string;

  propertyId?:string;

  status:EnquiryStatus;

  createdAt:string;


  project?:{
    id:string;
    name:string;
  };


  property?:{
    id:string;
    title:string;
  };

}
