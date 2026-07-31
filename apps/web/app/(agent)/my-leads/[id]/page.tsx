"use client";

import {useParams, useRouter} from "next/navigation";
import {useQuery,useMutation,useQueryClient} from "@tanstack/react-query";
import {useState} from "react";
import API from "@/lib/api";

import {
 ArrowLeft,
 Phone,
 MessageCircle,
 CalendarPlus,
 CheckCircle
} from "lucide-react";


export default function LeadDetailsPage(){


const queryClient = useQueryClient();


const [showFollowUp,setShowFollowUp]=useState(false);

const [followUp,setFollowUp]=useState({
 date:"",
 note:"",
});


const followUpMutation = useMutation({

mutationFn:async()=>{

return API.post(
`/lead-followups/${id}`,
{
 followUpDate:followUp.date,
 note:followUp.note,
}
);

},

onSuccess:()=>{

queryClient.invalidateQueries({
queryKey:["lead",id]
});

setShowFollowUp(false);

}

});


const statusMutation = useMutation({

mutationFn: async(status:string)=>{

return API.patch(
`/leads/${id}/status`,
{
status
}
);

},


onSuccess:()=>{

queryClient.invalidateQueries({
queryKey:["lead",id]
});

}

});



const router = useRouter();

const {id}=useParams();


const {
 data:lead,
 isLoading
}=useQuery({

queryKey:[
"lead",
id
],

queryFn:async()=>{

const res=await API.get(
`/leads/${id}`
);

return res.data;

}

});


if(isLoading)
return <div className="p-6">Loading...</div>;


if(!lead)
return <div className="p-6">Lead not found</div>;

  const statusLocked =
  lead.status === "BOOKED" ||
  lead.status === "LOST";




const project =
lead.project?.name ||
lead.property?.project?.name ||
"-";



return (

<div className="space-y-6 p-6">


<button
onClick={()=>router.back()}
className="
flex
items-center
gap-2
rounded-xl
border
px-4
py-2
"
>
<ArrowLeft size={18}/>
Back
</button>



<div className="rounded-3xl bg-white border p-8 space-y-6">


<div className="flex justify-between items-start">

<div>

<h1 className="text-3xl font-black">
{lead.customerName}
</h1>

<p className="text-slate-500">
{lead.mobile}
</p>

</div>


<select
value={lead.status}
disabled={statusLocked}
onChange={(e)=>statusMutation.mutate(e.target.value)}
className="
rounded-full
bg-blue-100
px-4
py-2
font-bold
text-blue-700
"
>

<option>NEW</option>
<option>CONTACTED</option>
<option>SITE_VISIT</option>
<option>NEGOTIATION</option>
<option>BOOKED</option>
<option>LOST</option>

</select>


</div>



<div className="grid md:grid-cols-3 gap-5">


<div className="rounded-2xl bg-slate-50 p-5">

<p className="text-sm text-slate-500">
Project
</p>

<p className="font-bold">
{project}
</p>

</div>



<div className="rounded-2xl bg-slate-50 p-5">

<p className="text-sm text-slate-500">
Property
</p>

<p className="font-bold">
{lead.property?.title || "-"}
</p>

</div>



<div className="rounded-2xl bg-slate-50 p-5">

<p className="text-sm text-slate-500">
Source
</p>

<p className="font-bold">
{lead.source}
</p>

</div>


</div>



<div className="flex gap-3">


<a
href={`tel:${lead.mobile}`}
className="
rounded-xl
bg-green-600
px-5
py-3
text-white
font-bold
"
>

<Phone className="inline mr-2" size={18}/>
Call

</a>



<a
href={`https://wa.me/91${lead.mobile}`}
target="_blank"
className="
rounded-xl
bg-emerald-500
px-5
py-3
text-white
font-bold
"
>

<MessageCircle className="inline mr-2" size={18}/>
WhatsApp

</a>



<button
onClick={()=>setShowFollowUp(true)}
className="
rounded-xl
bg-black
px-5
py-3
text-white
font-bold
"
>

<CalendarPlus className="inline mr-2" size={18}/>
Add Follow Up

</button>


</div>


</div>



{
showFollowUp && (

<div className="rounded-3xl border bg-white p-6 space-y-4">

<h2 className="text-xl font-black">
Add Follow Up
</h2>


<input
type="datetime-local"
value={followUp.date}
onChange={(e)=>setFollowUp({
...followUp,
date:e.target.value
})}
className="w-full rounded-xl border p-3"
/>


<textarea
value={followUp.note}
onChange={(e)=>setFollowUp({
...followUp,
note:e.target.value
})}
placeholder="Follow up note"
className="w-full rounded-xl border p-3"
/>


<div className="flex gap-3">

<button
onClick={()=>{
followUpMutation.mutate()
}}
className="rounded-xl bg-black px-5 py-3 text-white font-bold"
>
Save
</button>


<button
onClick={()=>setShowFollowUp(false)}
className="rounded-xl border px-5 py-3 font-bold"
>
Cancel
</button>

</div>

</div>

)
}


<div className="rounded-3xl bg-white border p-8">

<h2 className="text-xl font-black mb-5">
Activity Timeline
</h2>


{
lead.activities?.map((a:any)=>(
<div
key={a.id}
className="border-l-2 pl-5 mb-4"
>

<p className="font-bold">
{a.type}
</p>

<p className="text-sm text-slate-500">
{a.message}
</p>

</div>
))
}


</div>




</div>

)

}