
import {api} from "@/lib/axios";


export const bookingPaymentService={


async getByBooking(
 bookingId:string
){

const {data}=await api.get(
 `/booking-payments/booking/${bookingId}`
);

return data;

},



async getSummary(
 bookingId:string
){

const {data}=await api.get(
 `/booking-payments/booking/${bookingId}/summary`
);

return data;

},



async create(
 payload:any
){

    console.log("SENDING PAYMENT API =>", payload);
const {data}=await api.post(
 "/booking-payments",
 payload
);

return data;

}



};