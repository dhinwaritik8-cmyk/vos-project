
"use client";

import Link from "next/link";
import {useBookings} from "@/features/bookings/hooks/use-bookings";


function Status({
status
}:{
status:string
}){

const colors:any={

PENDING:"bg-yellow-100 text-yellow-700",

CONFIRMED:"bg-blue-100 text-blue-700",

PAYMENT_PENDING:"bg-orange-100 text-orange-700",

COMPLETED:"bg-green-100 text-green-700",

CANCELLED:"bg-red-100 text-red-700",

};


return (

<span
className={`
rounded-full
px-3
py-1
text-xs
font-bold
${colors[status] || "bg-slate-100"}
`}
>
{status}
</span>

)

}



export default function BookingsPage(){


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


<div>

<h1 className="text-3xl font-black">
Bookings
</h1>

<p className="text-slate-500">
Manage all property bookings
</p>

</div>




<div className="overflow-hidden rounded-3xl border bg-white">


<table className="hidden w-full md:table">


<thead>

<tr className="border-b text-left text-sm text-slate-500">

<th className="p-4">
Booking No
</th>

<th>
Customer
</th>

<th>
Project
</th>

<th>
Plot
</th>

<th>
Amount
</th>

<th>
Status
</th>

<th>
</th>

</tr>

</thead>



<tbody>


{
bookings.map((b:any)=>(

<tr
key={b.id}
className="border-b"
>


<td className="p-4 font-semibold">
{b.bookingNumber}
</td>


<td>

<p className="font-semibold">
{
b.customer
?
`${b.customer.firstName || ""} ${b.customer.lastName || ""}`
:
b.lead?.customerName || "-"
}
</p>


<p className="text-xs text-slate-500">
{
b.customer?.mobile ||
b.lead?.mobile ||
""
}
</p>


</td>



<td>
{b.project?.name || "-"}
</td>



<td>
{b.plot?.plotNumber || "-"}
</td>



<td className="font-bold">
₹{Number(b.bookingAmount || 0).toLocaleString("en-GB")}
</td>



<td>
<Status status={b.status}/>
</td>



<td>

<Link
href={`/bookings/${b.id}`}
className="rounded-xl bg-black px-4 py-2 text-white"
>
View
</Link>

</td>


</tr>

))

}



</tbody>


</table>





<div className="space-y-4 p-4 md:hidden">


{
bookings.map((b:any)=>(

<div
key={b.id}
className="rounded-2xl border p-4 space-y-3"
>


<div className="flex justify-between">

<b>
{b.bookingNumber}
</b>

<Status status={b.status}/>

</div>



<p>
Customer:
<b>
{
b.customer?.firstName ||
b.lead?.customerName ||
"-"
}
</b>
</p>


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



<Link
href={`/bookings/${b.id}`}
className="block rounded-xl bg-black p-3 text-center text-white"
>
View Booking
</Link>


</div>

))

}


</div>



</div>


</div>

)

}
