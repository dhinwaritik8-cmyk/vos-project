import {
  getEnquiries,
} from "../api/enquiries.api";


export const EnquiryService = {

  getAll(){

    return getEnquiries();

  },

};
