
"use client";

import Link from "next/link";
import {useCustomerDashboard} from "@/features/customers/hooks/use-customer-dashboard";


export default function MyBookings(){


const {
data,
isLoading
}=useCustomerDashboard();


if(isLoading)
return <div className="p-6">Loading...</div>


const bookings=data?.bookings || [];


return (

<div className="space-y-6 p-6">


<h1 className="text-3xl font-black">
My Bookings
</h1>


{
bookings.length ?


<div className="grid gap-5 md:grid-cols-2">


{
bookings.map((b:any)=>(


<div
key={b.id}
className="rounded-3xl border bg-white p-6 space-y-3"
>


<h2 className="text-xl font-bold">
{b.project?.name || "-"}
</h2>


<p>
Plot:
<b>
 {b.plot?.plotNumber || "-"}
</b>
</p>


<p>
Status:
<b>
 {b.status}
</b>
</p>


<p>
Amount:
<b>
 ₹{b.totalAmount}
</b>
</p>


<Link
href={`/customer-bookings/${b.id}`}
className="block rounded-xl bg-black p-3 text-center text-white"
>
View Details
</Link>


</div>


))

}


</div>


:

<div className="rounded-2xl border border-dashed bg-white p-10 text-center text-slate-500">
No bookings found.
</div>


}


</div>

)

}
