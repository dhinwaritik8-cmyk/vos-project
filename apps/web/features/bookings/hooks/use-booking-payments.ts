
import {useQuery,useMutation,useQueryClient} from "@tanstack/react-query";
import {bookingPaymentService} from "../services/booking-payment.service";


export function useBookingPayments(
 bookingId:string
){

return useQuery({

queryKey:[
 "booking-payments",
 bookingId
],

queryFn:
()=>bookingPaymentService.getByBooking(bookingId)

});

}




export function useBookingPaymentSummary(
 bookingId:string
){

return useQuery({

queryKey:[
 "booking-payment-summary",
 bookingId
],

queryFn:
()=>bookingPaymentService.getSummary(bookingId)

});

}





export function useCreateBookingPayment(){

const qc=useQueryClient();


return useMutation({

mutationFn:
(payload:any)=>{
console.log("PAYMENT PAYLOAD =>",payload);
return bookingPaymentService.create(payload);
},


onSuccess:(_,payload)=>{

qc.invalidateQueries({
queryKey:[
 "booking-payments",
 payload.bookingId
]
});


qc.invalidateQueries({
queryKey:[
 "booking-payment-summary",
 payload.bookingId
]
});


qc.invalidateQueries({
queryKey:[
 "booking",
 payload.bookingId
]
});


qc.invalidateQueries({
queryKey:[
 "bookings"
]
});


}


});

}
