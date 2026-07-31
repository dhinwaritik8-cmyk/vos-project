
"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import api from "@/lib/axios";


export default function Page(){


const {
 data:customers=[],
 isLoading,
}=useQuery({

 queryKey:["customers"],

 queryFn:async()=>{

   const res=await api.get(
    "/users/customers"
   );

   return res.data;

 }

});


if(isLoading){

 return (
  <div className="p-6">
   Loading customers...
  </div>
 );

}


return (

<div className="space-y-6 p-6">


<div>

<h1 className="text-3xl font-black">
Customers
</h1>

<p className="text-slate-500 mt-2">
Manage all registered customers
</p>

</div>



<div className="rounded-2xl border bg-white overflow-hidden">

<div className="overflow-x-auto">

<table className="w-full text-sm">


<thead className="bg-slate-50 border-b">

<tr>

<th className="p-4 text-left">
Customer
</th>

<th className="p-4 text-left">
Contact
</th>

<th className="p-4 text-left">
Bookings
</th>

<th className="p-4 text-left">
Leads
</th>

<th className="p-4 text-left">
Status
</th>

<th className="p-4">
Action
</th>

</tr>

</thead>



<tbody>

{customers.map((c:any)=>(

<tr
key={c.id}
className="border-b hover:bg-slate-50"
>


<td className="p-4">

<p className="font-semibold">
{c.firstName} {c.lastName || ""}
</p>

<p className="text-xs text-slate-500">
{c.email}
</p>

</td>


<td className="p-4">

{c.mobile || "-"}

</td>


<td className="p-4 font-semibold">

{c._count?.bookings || 0}

</td>


<td className="p-4">

{c._count?.leads || 0}

</td>


<td className="p-4">

<span className="rounded-full bg-green-100 px-3 py-1 text-xs">

{c.status}

</span>

</td>


<td className="p-4">

<Link

href={`/customers/${c.id}`}

className="rounded-lg bg-black px-4 py-2 text-white text-xs"

>

View

</Link>

</td>


</tr>

))}


</tbody>


</table>

</div>

</div>


</div>

);

}
