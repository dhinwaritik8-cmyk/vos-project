
"use client";

import {useParams} from "next/navigation";
import {useBooking} from "@/features/bookings/hooks/use-bookings";
import PaymentHistory from "@/features/bookings/components/PaymentHistory";


export default function CustomerBookingPage(){

const {id}=useParams<{id:string}>();

const {
 data:booking,
 isLoading
}=useBooking(id);


if(isLoading)
return <div className="p-6">Loading...</div>


if(!booking)
return <div className="p-6">Booking not found</div>


return (

<div className="space-y-6 p-6">

<h1 className="text-3xl font-black">
My Booking
</h1>


<div className="grid gap-4 md:grid-cols-4">

<Card title="Project" value={booking.project?.name}/>
<Card title="Plot" value={booking.plot?.plotNumber}/>
<Card title="Status" value={booking.status}/>
<Card title="Amount" value={`₹${booking.totalAmount}`}/>

</div>


<section className="rounded-3xl border bg-white p-6">

<h2 className="text-xl font-bold">
Property Details
</h2>

<p>
Area:
<b>
 {booking.plot?.area} sq.ft
</b>
</p>

</section>


<PaymentHistory bookingId={id}/>


</div>

)

}



function Card({
title,
value
}:{
title:string;
value:any;
}){

return (

<div className="rounded-2xl border bg-white p-5">

<p className="text-sm text-slate-500">
{title}
</p>

<p className="mt-2 text-xl font-black">
{value || "-"}
</p>

</div>

)

}
