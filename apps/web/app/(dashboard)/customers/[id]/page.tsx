
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";


export default function CustomerDetailsPage(){

const {id}=useParams<{id:string}>();


const {
 data:customer,
 isLoading
}=useQuery({

 queryKey:["customer",id],

 queryFn:async()=>{

 const res=await api.get(
  `/users/customers/${id}`
 );

 return res.data;

 },

 enabled:!!id

});



if(isLoading)
return (
<div className="p-6">
Loading customer...
</div>
);



if(!customer)
return (
<div className="p-6 text-red-600">
Customer not found
</div>
);



return (

<div className="space-y-6 p-6">


<div>

<h1 className="text-3xl font-black">
{customer.firstName} {customer.lastName || ""}
</h1>

<p className="text-slate-500">
{customer.email}
</p>

</div>



<div className="grid gap-4 md:grid-cols-4">


<Card
title="Mobile"
value={customer.mobile || "-"}
/>


<Card
title="Status"
value={customer.status}
/>


<Card
title="Total Purchase"
value={`₹${customer.paymentSummary?.totalPurchase || 0}`}
/>


<Card
title="Total Paid"
value={`₹${customer.paymentSummary?.totalPaid || 0}`}
/>


<Card
title="Pending Amount"
value={`₹${customer.paymentSummary?.pendingAmount || 0}`}
/>


<Card
title="Joined"
value={
new Date(customer.createdAt)
.toLocaleDateString()
}
/>


</div>




<section className="rounded-3xl border bg-white p-6">


<h2 className="mb-5 text-xl font-bold">
Bookings
</h2>


{
customer.bookings?.length ? (

<div className="space-y-3">

{
customer.bookings.map((b:any)=>(

<Link
key={b.id}
href={`/bookings/${b.id}`}
className="rounded-xl border p-4 flex justify-between hover:bg-slate-50"
>

<div>

<p className="font-bold">
{b.bookingNumber}
</p>

<p className="text-sm text-slate-500">
{b.project?.name || "-"}
</p>

</div>


<div className="text-right">

<p>
₹{b.totalAmount}
</p>

<p className="text-sm">
{b.status}
</p>

</div>


</Link>

))

}

</div>

):

(
<p>No bookings found</p>
)

}


</section>




<section className="rounded-3xl border bg-white p-6">


<h2 className="mb-5 text-xl font-bold">
Leads
</h2>


{
customer.leads?.length ? (

customer.leads.map((l:any)=>(

<div
key={l.id}
className="border rounded-xl p-4 mb-3"
>

<p className="font-bold">
{l.customerName}
</p>

<p>
{l.status}
</p>

</div>

))

):

(
<p>No leads found</p>
)

}


</section>


</div>

);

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

<p className="mt-2 text-xl font-bold">
{value}
</p>

</div>

);

}
