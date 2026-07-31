
"use client";

import Link from "next/link";
import {useBookings} from "@/features/bookings/hooks/use-bookings";


export default function AgentBookingsPage(){


const {
data:bookings=[],
isLoading
}=useBookings();



if(isLoading)

return (
<div className="p-6">
Loading bookings...
</div>
);



return (

<div className="space-y-6 p-6">


<h1 className="text-3xl font-black">
My Bookings
</h1>


<div className="grid gap-5">


{
bookings.map((b:any)=>(


<div
key={b.id}
className="rounded-2xl border bg-white p-6"
>


<div className="flex justify-between">


<div>

<h2 className="text-xl font-bold">
{b.customer?.firstName || b.lead?.customerName || "-"}
</h2>


<p className="text-sm text-slate-500">
{b.project?.name || "-"}
</p>

</div>


<span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
{b.status}
</span>


</div>



<div className="mt-4 space-y-2">


<p>
Plot:
<b>
 {b.plot?.plotNumber || "-"}
</b>
</p>


<p>
Amount:
<b>
 ₹{b.bookingAmount}
</b>
</p>


</div>



<Link
href={`/my-bookings/${b.id}`}
className="mt-4 block rounded-xl bg-black p-3 text-center text-white"
>
View Booking
</Link>


</div>


))

}


</div>


</div>

)

}
