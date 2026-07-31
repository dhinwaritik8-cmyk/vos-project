
import {useQuery, useQueryClient, useMutation} from "@tanstack/react-query";
import {bookingService} from "../services/booking.service";


export function useBookings(){

return useQuery({

queryKey:["bookings"],

queryFn:
()=>bookingService.getAll()

});

}


export function useBooking(id:string){

return useQuery({

queryKey:["booking",id],

queryFn:
()=>bookingService.getById(id),

enabled:!!id

});

}



export function useUpdateBooking(){

const queryClient=useQueryClient();


return useMutation({

mutationFn:
({id,data}:{
 id:string;
 data:any;
})=>
bookingService.update(id,data),


onSuccess:(data)=>{

console.log("BOOKING UPDATED:",data);

queryClient.invalidateQueries({
 queryKey:["booking",data.id]
});


queryClient.invalidateQueries({
 queryKey:["bookings"]
});


},

onError:(error:any)=>{

console.log(
"BOOKING UPDATE ERROR:",
error.response?.data || error
);

}

});

}
