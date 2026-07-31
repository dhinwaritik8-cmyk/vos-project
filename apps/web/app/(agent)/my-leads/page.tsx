"use client";

import {useQuery} from "@tanstack/react-query";
import API from "@/lib/api";

import {
  Phone,
  MessageCircle,
  Eye,
  CalendarPlus,
  MapPin,
  Building2,
} from "lucide-react";

import Link from "next/link";


export default function AgentLeadsPage(){


const {
data:leads=[],
isLoading
}=useQuery({

queryKey:[
"agent-leads"
],

queryFn:async()=>{

const res=await API.get(
"/agent/leads"
);

return res.data;

}

});



if(isLoading)

return (
<div className="p-6 text-slate-500">
Loading leads...
</div>
);



return (

<div className="space-y-8 p-6">


<div>

<h1 className="text-3xl font-black text-slate-900">
My Leads
</h1>

<p className="text-sm text-slate-500 mt-1">
Manage customers, follow-ups and conversions
</p>

</div>



<div className="grid gap-6">


{
leads.map((lead:any)=>{


const projectName =
lead.project?.name ||
lead.property?.project?.name ||
"-";


const plot =
lead.plot?.plotNumber ||
lead.property?.title ||
"-";


return (

<div
key={lead.id}
className="
rounded-3xl
border
bg-white
p-6
shadow-sm
hover:shadow-lg
transition
"
>


<div className="flex justify-between gap-4">


<div>

<h2 className="text-xl font-bold text-slate-900">
{lead.customerName}
</h2>


<p className="text-sm text-slate-500">
{lead.mobile}
</p>

</div>



<span
className="
rounded-full
bg-blue-100
px-4
py-2
text-xs
font-bold
text-blue-700
h-fit
"
>
{lead.status}
</span>


</div>





<div className="mt-6 grid md:grid-cols-3 gap-4">


<div className="rounded-xl bg-slate-50 p-4">

<div className="flex items-center gap-2 text-xs text-slate-500">
<Building2 size={15}/>
Project
</div>


<p className="font-bold mt-1">
{projectName}
</p>

</div>





<div className="rounded-xl bg-slate-50 p-4">

<div className="flex items-center gap-2 text-xs text-slate-500">
<MapPin size={15}/>
Plot / Property
</div>


<p className="font-bold mt-1">
{plot}
</p>

</div>





<div className="rounded-xl bg-slate-50 p-4">

<p className="text-xs text-slate-500">
Source
</p>

<p className="font-bold mt-1">
{lead.source}
</p>

</div>


</div>






<div className="mt-6 flex flex-wrap gap-3">


<a
href={`tel:${lead.mobile}`}
className="
flex
items-center
gap-2
rounded-xl
bg-green-600
px-4
py-2
text-white
text-sm
font-bold
"
>
<Phone size={16}/>
Call
</a>




<a
href={`https://wa.me/91${lead.mobile}`}
target="_blank"
className="
flex
items-center
gap-2
rounded-xl
bg-emerald-500
px-4
py-2
text-white
text-sm
font-bold
"
>
<MessageCircle size={16}/>
WhatsApp
</a>




<Link
href={`/my-leads/${lead.id}`}
className="
flex
items-center
gap-2
rounded-xl
bg-black
px-4
py-2
text-white
text-sm
font-bold
"
>
<Eye size={16}/>
View
</Link>




<Link
href={`/my-leads/${lead.id}/followups`}
className="
flex
items-center
gap-2
rounded-xl
border
px-4
py-2
text-sm
font-bold
"
>
<CalendarPlus size={16}/>
Follow Up
</Link>


</div>




</div>

)

})

}


</div>


</div>

)

}
