
"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { toast } from "sonner";

import {useState,useEffect} from "react";


export default function ProjectLayoutPublicViewer({
layout
}:{
layout:any;
}){


const [selected,setSelected]=useState<any>(null);

useEffect(()=>{

const params =
new URLSearchParams(
window.location.search
);

const plotId =
params.get("plot");


if(plotId){

const plot =
layout.plots?.find(
(p:any)=>p.id===plotId
);

if(plot){
setSelected(plot);
}

}

},[layout]);

const [loading,setLoading]=useState(false);

const router = useRouter();

const user =
useAuthStore(
(state)=>state.user
);



return (

<div className="rounded-3xl border bg-white p-6">


<h2 className="mb-6 text-3xl font-black">
{layout.name}
</h2>


<div className="relative overflow-hidden rounded-3xl">


<img
src={`${process.env.NEXT_PUBLIC_MEDIA_URL}${layout.mapUrl}`}
className="w-full"
/>


<svg
className="absolute inset-0 h-full w-full"
viewBox="0 0 100 100"
preserveAspectRatio="none"
>


{
layout.plots?.map((plot:any)=>{


const points =
plot.geometry?.points || [];


const polygon =
points
.map(
(p:any)=>`${p.x},${p.y}`
)
.join(" ");


return (

<g
key={plot.id}
onClick={()=>{

if(plot.status === "BOOKED"){

toast.error(
"Sorry, this plot is already booked."
);

return;

}

setSelected(plot);

}}
className="cursor-pointer"
>


<polygon
points={polygon}
fill={
plot.status==="AVAILABLE"
?
"rgba(16,185,129,.45)"
:
"rgba(239,68,68,.45)"
}
stroke="white"
strokeWidth="0.5"
/>


<text
x={points[0]?.x}
y={points[0]?.y}
fontSize="3"
fill="white"
>
{plot.plotNumber}
</text>


</g>

)

})

}


</svg>


</div>





{
selected && (

<div className="mt-8 rounded-3xl bg-slate-950 p-8 text-white">


<div className="flex justify-between">

<h3 className="text-3xl font-black">
Plot {selected.plotNumber}
</h3>


<button
onClick={()=>setSelected(null)}
>
✕
</button>

</div>


<div className="mt-6 space-y-3 text-lg">

<p>
Area: {selected.area} sq.ft
</p>

<p>
Facing: {selected.facing}
</p>

<p>
Status: {selected.status}
</p>

</div>


<button

onClick={async()=>{


if(!user){

router.push(
`/login?redirect=${encodeURIComponent(
`/projects-list/${layout.project?.slug || ""}?plot=${selected.id}`
)}`
);

return;

}


const confirmInterest =
window.confirm(
"Are you sure you want to submit your interest for this plot?"
);


if(!confirmInterest){
return;
}


console.log("INTEREST CLICKED", selected);

const token =
useAuthStore.getState().accessToken;

console.log("LEAD TOKEN:", token);

if(!token){
toast.error("Please login again");
return;
}

setLoading(true);


console.log("SENDING LEAD");

const res =
await fetch(
"${process.env.NEXT_PUBLIC_API_URL}/leads/customer",
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:
`Bearer ${
token
}`
},
body:JSON.stringify({

customerName:
user.firstName+" "+(user.lastName||""),

mobile:
user.mobile || "",

email:
user.email,

message:
`Interested in Plot ${selected.plotNumber}`,

projectId:
layout.projectId,

plotId:
selected.id

})

}
);


setLoading(false);


const data =
await res.json();

console.log("LEAD RESPONSE", data);


if(data.duplicate){

toast.error(
"You have already shown interest in this plot.",
{
duration:4000
}
);

}
else if(res.ok){

toast.success(
"Thank you! Our team will contact you shortly regarding this plot.",
{
duration:4000
}
);

}
else{

toast.error(
"Unable to submit request"
);

}

}}

className="
mt-8
w-full
rounded-xl
bg-emerald-500
py-4
font-bold
"
>

{
loading
?
"Submitting..."
:
"Express Interest"
}

</button>


</div>

)

}


</div>

)

}